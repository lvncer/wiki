import fs from "node:fs";
import path from "node:path";
import {
  splitFrontmatter,
  stripGeneratedIndexBlock,
  titleOf,
} from "../markdown/frontmatter";
import {
  type Heading,
  type LinkedNote,
  processMarkdown,
} from "../markdown/markdown";
import {
  CONTENT_ROOT,
  listImmediateChildren,
  readFileUtf8,
  topCategoryOf,
  walkDirectories,
  walkMarkdownFiles,
} from "../source/fs";
import { type GitFileInfo, gitInfoFor } from "../source/git";
import { fileToSlug, parentSlugOf } from "../source/slug";
import { colorForCategory } from "./categories";
import { collectFeatured } from "./featured";

const CACHE_DIR = path.resolve(process.cwd(), ".content-cache");
const PUBLIC_GENERATED_DIR = path.resolve(process.cwd(), "public", "generated");

export interface DirectoryEntry {
  kind: "folder" | "file";
  slug: string;
  title: string;
}

export interface NoteRecord {
  slug: string;
  title: string;
  category?: string;
  /** SEO 用の説明(140字程度)。frontmatter の description、本文冒頭の段落、フォルダの子の一覧、
   *  見出し一覧の順に採る。どれも作れなければ undefined(app 側が定型文にする)。 */
  description?: string;
  /** frontmatter が `noindex: true` の記事。検索エンジンに載せず、sitemap からも外す。 */
  noindex?: boolean;
  /** git コミット履歴から取得した作成者・作成日・最終更新日。shallow clone 等では undefined。 */
  author?: string;
  createdAt?: string;
  updatedAt?: string;
  html: string;
  /** 右パネルの目次用。本文中の h2/h3 一覧(出現順)。 */
  headings: Heading[];
  backlinks: { slug: string; title: string }[];
  /** README.md かつ直下に子がある場合のみ: GitHub 風のフォルダ内一覧(サブフォルダ→ファイルの順)。 */
  children?: DirectoryEntry[];
}

interface InternalRecord {
  absPath: string;
  title: string;
  category?: string;
  html: string;
  headings: Heading[];
  description?: string;
  noindex: boolean;
  plainText: string;
  linkedNotes: LinkedNote[];
  gitInfo?: GitFileInfo;
}

/** SEO description 用に、空白をつめて140字程度へトリムする。空なら undefined。 */
function clipDescription(text: string | undefined): string | undefined {
  if (!text) return undefined;
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return undefined;
  const MAX = 140;
  return clean.length > MAX ? `${clean.slice(0, MAX)}…` : clean;
}

/** frontmatter の `description`(文字列のときだけ)。 */
function frontmatterDescription(
  data: Record<string, unknown>,
): string | undefined {
  return typeof data.description === "string"
    ? clipDescription(data.description)
    : undefined;
}

/** 本文に使える段落が無いフォルダページ用: 直下の子の名前を並べる。 */
function childrenDescription(
  title: string,
  children: DirectoryEntry[] | undefined,
): string | undefined {
  if (!children?.length) return undefined;
  return clipDescription(
    `${title}の記事一覧: ${children.map((c) => c.title).join("、")}`,
  );
}

/** 本文に使える段落が無い記事用: h2/h3 の見出しを並べる。 */
function headingsDescription(
  title: string,
  headings: Heading[],
): string | undefined {
  if (headings.length === 0) return undefined;
  return clipDescription(
    `${title}の内容: ${headings.map((h) => h.text).join("、")}`,
  );
}

/** 指定フォルダ直下の子(サブフォルダ→ファイルの順)を一覧化する。
 *  GitHub のリポジトリブラウザ相当の一覧を Web 側だけで組み立てる(ソースの .md は変更しない)。
 *  `allSlugs` には実ファイルだけでなく README.md を持たない合成ディレクトリページも含める。 */
function directoryChildrenForDir(
  dirAbsPath: string,
  allSlugs: Set<string>,
): DirectoryEntry[] | undefined {
  const { dirs, files } = listImmediateChildren(dirAbsPath);
  const entries: DirectoryEntry[] = [];

  // 表示名は H1(表記ゆれが大きい)ではなく、実際のフォルダ名・ファイル名をそのまま使う。
  for (const d of dirs) {
    const slug = fileToSlug(path.join(d, "README.md"));
    if (allSlugs.has(slug))
      entries.push({ kind: "folder", slug, title: path.basename(d) });
  }
  for (const f of files) {
    if (!f.toLowerCase().endsWith(".md")) continue;
    if (path.basename(f).toLowerCase() === "readme.md") continue;
    const slug = fileToSlug(f);
    if (allSlugs.has(slug))
      entries.push({ kind: "file", slug, title: path.basename(f, ".md") });
  }
  return entries.length > 0 ? entries : undefined;
}

/** README.md のファイルについてのみ、直下の子を一覧化する(それ以外の .md は一覧を持たない)。 */
function directoryChildrenFor(
  absPath: string,
  allSlugs: Set<string>,
): DirectoryEntry[] | undefined {
  if (path.basename(absPath).toLowerCase() !== "readme.md") return undefined;
  return directoryChildrenForDir(path.dirname(absPath), allSlugs);
}

export interface TreeNode {
  kind: "folder" | "file";
  slug: string;
  title: string;
  children?: TreeNode[];
}

/** CONTENT_ROOT 以下を再帰的に辿り、サイドバーのファイルツリー全体を組み立てる。
 *  本物のファイルツリー(Cursor 等のエディタのサイドバー)を再現するため、表示名は常に
 *  実際のファイル名・フォルダ名をそのまま使う(本文の H1 由来のタイトルは使わない)。
 *  README.md も普通のファイルとして一覧に含める(= README しか無いフォルダでも
 *  展開すれば README.md をクリックしてページを開ける)。 */
function buildTree(dirAbsPath: string, allSlugs: Set<string>): TreeNode[] {
  const { dirs, files } = listImmediateChildren(dirAbsPath);
  const nodes: TreeNode[] = [];

  for (const d of dirs) {
    const slug = fileToSlug(path.join(d, "README.md"));
    if (!allSlugs.has(slug)) continue;
    const children = buildTree(d, allSlugs);
    nodes.push({
      kind: "folder",
      slug,
      title: path.basename(d),
      children: children.length > 0 ? children : undefined,
    });
  }
  for (const f of files) {
    if (!f.toLowerCase().endsWith(".md")) continue;
    const slug = fileToSlug(f);
    if (!allSlugs.has(slug)) continue;
    nodes.push({
      kind: "file",
      slug,
      title: path.basename(f),
    });
  }
  return nodes;
}

function fallbackTitleFor(absPath: string, slug: string): string {
  if (slug === "") return "lvncerpedia";
  const base = path.basename(absPath);
  if (base.toLowerCase() === "readme.md") {
    return path.basename(path.dirname(absPath));
  }
  return base.replace(/\.md$/i, "");
}

/** リポジトリ全体を一度だけ読み、本文HTML・検索用プレーンテキスト・グラフ用エッジを生成する。
 *  next.config.ts から dev / build の両方で必ず一度呼ばれる(npm スクリプトのライフサイクルに依存しない)。 */
export function buildContentData(): { notes: NoteRecord[] } {
  const files = walkMarkdownFiles();
  const bySlug = new Map<string, InternalRecord>();

  for (const absPath of files) {
    const raw = readFileUtf8(absPath);
    const { data, content } = splitFrontmatter(raw);
    const slug = fileToSlug(absPath);
    const title = titleOf(content, fallbackTitleFor(absPath, slug));
    // linkedNotes(グラフ・バックリンク用)は元の本文から抽出する。
    // 旧 .scripts/gen_index.py の索引ブロックが残っているファイルがあっても、
    // 表示用 HTML だけブロックを除くので、リンク抽出には影響しない。
    const { html, linkedNotes, plainText, excerpt, headings } = processMarkdown(
      absPath,
      content,
    );
    // 表示用 HTML だけ、GitHub 風の一覧コンポーネントに置き換える自動生成ブロックを取り除く
    // (コメントマーカーはレンダリング後も HTML コメントとして残るため、同じ正規表現で除去できる)。
    const displayHtml = stripGeneratedIndexBlock(html);
    bySlug.set(slug, {
      absPath,
      title,
      category: topCategoryOf(absPath),
      html: displayHtml,
      headings,
      description: frontmatterDescription(data) ?? clipDescription(excerpt),
      noindex: data.noindex === true,
      plainText: plainText.slice(0, 20000),
      linkedNotes,
      gitInfo: gitInfoFor(absPath),
    });
  }

  // README.md を持たないフォルダにも、最低限ファイルツリーだけは表示できるよう合成ページを用意する
  // (直下に何かしら子がある場合のみ。完全に空のフォルダは対象外)。
  const allSlugs = new Set(bySlug.keys());
  const syntheticDirs: { slug: string; absPath: string }[] = [];
  for (const absPath of walkDirectories()) {
    const slug = fileToSlug(path.join(absPath, "README.md"));
    if (allSlugs.has(slug)) continue;
    const { dirs, files } = listImmediateChildren(absPath);
    if (dirs.length === 0 && files.length === 0) continue;
    allSlugs.add(slug);
    syntheticDirs.push({ slug, absPath });
  }

  const titleBySlug = new Map<string, string>();
  for (const [slug, rec] of bySlug) titleBySlug.set(slug, rec.title);
  for (const { slug, absPath } of syntheticDirs)
    titleBySlug.set(slug, path.basename(absPath));

  // バックリンク(逆引き): UI 表示用なので同じ相手からの重複リンクは1件にまとめる(フォルダ宛リンクも含める)
  const backlinkMap = new Map<string, Set<string>>();
  // グラフのエッジ: 本文中の(手書きの)リンク + 下で足すフォルダ構造のエッジ。フォルダ宛リンクは除く。
  const graphLinks: { source: string; target: string }[] = [];

  for (const [slug, rec] of bySlug) {
    for (const link of rec.linkedNotes) {
      const targetSlug = fileToSlug(link.absPath);
      if (targetSlug === slug) continue;
      if (!allSlugs.has(targetSlug)) continue;
      if (!link.isDirectoryLink)
        graphLinks.push({ source: slug, target: targetSlug });
      let backlinks = backlinkMap.get(targetSlug);
      if (!backlinks) {
        backlinks = new Set();
        backlinkMap.set(targetSlug, backlinks);
      }
      backlinks.add(slug);
    }
  }

  // フォルダ構造のエッジ(親フォルダ → 直下のフォルダ/ノート)。グラフ専用で、被リンクには含めない。
  // かつては .scripts/gen_index.py が各 README に埋め込む索引リンクがこの役を担っていた。
  // 本文リンクと同じ組(向きは問わない)がすでにあれば足さない。
  const pairKey = (a: string, b: string) =>
    a < b ? `${a}\t${b}` : `${b}\t${a}`;
  const linkedPairs = new Set(
    graphLinks.map((l) => pairKey(l.source, l.target)),
  );
  for (const slug of [...allSlugs].sort()) {
    const parent = parentSlugOf(slug);
    if (parent === undefined || !allSlugs.has(parent)) continue;
    const key = pairKey(parent, slug);
    if (linkedPairs.has(key)) continue;
    linkedPairs.add(key);
    graphLinks.push({ source: parent, target: slug });
  }

  const realNotes: NoteRecord[] = [...bySlug.entries()].map(([slug, rec]) => {
    const children = directoryChildrenFor(rec.absPath, allSlugs);
    return {
      slug,
      title: rec.title,
      category: rec.category,
      description:
        rec.description ??
        childrenDescription(rec.title, children) ??
        headingsDescription(rec.title, rec.headings),
      noindex: rec.noindex || undefined,
      author: rec.gitInfo?.createdAuthor,
      createdAt: rec.gitInfo?.createdAt,
      updatedAt: rec.gitInfo?.lastUpdatedAt,
      html: rec.html,
      headings: rec.headings,
      backlinks: [...(backlinkMap.get(slug) ?? [])]
        .map((s) => ({ slug: s, title: titleBySlug.get(s) ?? s }))
        .sort((a, b) => a.title.localeCompare(b.title, "ja")),
      children,
    };
  });

  const syntheticNotes: NoteRecord[] = syntheticDirs.map(
    ({ slug, absPath }) => {
      const title = path.basename(absPath);
      const virtualReadme = path.join(absPath, "README.md");
      const { html, headings } = processMarkdown(virtualReadme, `# ${title}\n`);
      const children = directoryChildrenForDir(absPath, allSlugs);
      return {
        slug,
        title,
        category: topCategoryOf(virtualReadme),
        description: childrenDescription(title, children),
        html,
        headings,
        backlinks: [...(backlinkMap.get(slug) ?? [])]
          .map((s) => ({ slug: s, title: titleBySlug.get(s) ?? s }))
          .sort((a, b) => a.title.localeCompare(b.title, "ja")),
        children,
      };
    },
  );

  const notes: NoteRecord[] = [...realNotes, ...syntheticNotes].sort((a, b) =>
    a.slug.localeCompare(b.slug),
  );

  // --- 内部キャッシュ(public 配下には置かない=ブラウザから直接見えない) ---
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(CACHE_DIR, "notes.json"),
    JSON.stringify(notes),
    "utf-8",
  );

  // --- ブラウザから fetch される生成物 ---
  fs.mkdirSync(PUBLIC_GENERATED_DIR, { recursive: true });

  // ファイルツリーはサイドバーがブラウザから読む。layout に props で渡すと、全ページの HTML と
  // RSC ペイロードにツリー全体が複製され、デプロイの容量が膨らむ(Issue #43)。
  fs.writeFileSync(
    path.join(PUBLIC_GENERATED_DIR, "tree.json"),
    JSON.stringify(buildTree(CONTENT_ROOT, allSlugs)),
    "utf-8",
  );

  fs.writeFileSync(
    path.join(PUBLIC_GENERATED_DIR, "featured.json"),
    JSON.stringify(collectFeatured(realNotes)),
    "utf-8",
  );

  const graphNodes = notes.map((n) => ({
    id: n.slug,
    title: n.title,
    category: n.category ?? null,
    color: colorForCategory(n.category),
  }));
  fs.writeFileSync(
    path.join(PUBLIC_GENERATED_DIR, "graph.json"),
    JSON.stringify({ nodes: graphNodes, links: graphLinks }),
    "utf-8",
  );

  const searchDocs = notes.map((n) => ({
    id: n.slug,
    title: n.title,
    category: n.category ?? null,
    slug: n.slug,
    body: bySlug.get(n.slug)?.plainText ?? "",
  }));
  fs.writeFileSync(
    path.join(PUBLIC_GENERATED_DIR, "search-docs.json"),
    JSON.stringify(searchDocs),
    "utf-8",
  );

  return { notes };
}
