import path from "node:path";
import dockerfile from "highlight.js/lib/languages/dockerfile";
import dos from "highlight.js/lib/languages/dos";
import glsl from "highlight.js/lib/languages/glsl";
import powershell from "highlight.js/lib/languages/powershell";
import vim from "highlight.js/lib/languages/vim";
import { common } from "lowlight";
import { toString as mdastToString } from "mdast-util-to-string";
import rehypeHighlight, {
  type Options as HighlightOptions,
} from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";
import { fileToSlug } from "../source/slug";
import { copyAssetToPublic } from "./assets";
import { resolveLink } from "./links";
import { parseYoutubeUrl, youtubeEmbedHtml } from "./youtube";

/** コードブロックの色分け設定。言語指定が無いブロックは色分けしない。 */
const HIGHLIGHT_OPTIONS: HighlightOptions = {
  // common に無い言語のうち、wiki 内で使われているものを足している
  languages: { ...common, dockerfile, dos, glsl, powershell, vim },
  // highlight.js に GDScript が無いので、構文が近い Python で代用する
  aliases: { python: ["gdscript"] },
  // mermaid は MermaidDiagrams が図に変換するので触らない
  plainText: ["mermaid"],
};

type MdastLike = Parameters<typeof visit>[0];
type LinkNode = {
  type: "link";
  url: string;
  data?: { hProperties?: Record<string, unknown> };
};
type ImageNode = { type: "image"; url: string };
type HastElement = {
  type: "element";
  tagName: string;
  properties?: Record<string, unknown>;
  children?: unknown[];
};
type TextNode = { type: "text"; value: string };
type ListItemNode = {
  type: "listItem";
  checked?: boolean | null;
  children?: Array<{ type: string; children?: unknown[] }>;
  data?: { hProperties?: Record<string, unknown> };
};

export interface LinkedNote {
  absPath: string;
  /** true ならフォルダ宛リンク(README.md を暗黙補完)。.scripts/gen_index.py --stats の
   *  「フォルダ宛リンク」と同じ扱いで、バックリンクには含めるがグラフのエッジからは除外する。 */
  isDirectoryLink: boolean;
}

export interface Heading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface MarkdownResult {
  html: string;
  /** グラフのエッジ・バックリンク計算に使う、解決できたノートリンク一覧(重複あり得る)。 */
  linkedNotes: LinkedNote[];
  /** 検索インデックス用のプレーンテキスト。 */
  plainText: string;
  /** SEO description 用の、本文中最初の段落のプレーンテキスト(見出し・自動生成ブロック・
   *  テーブル/コード等は対象外)。見つからなければ undefined。 */
  excerpt?: string;
  /** 右パネルの目次用。本文中の h2/h3 を出現順に収集(rehype-slug が付与した id を使う)。 */
  headings: Heading[];
}

/** 通常の Markdown リンク構文 `[text](url)` / `![alt](src)` の url を解決し、
 *  サイト内パス(/wiki/...)やコピー後のアセットパス(/wiki-assets/...)に書き換える。 */
function noteOrDirSlugUrl(absPath: string, hash?: string): string {
  const slug = fileToSlug(absPath);
  const base =
    slug === ""
      ? "/"
      : `/wiki/${slug.split("/").map(encodeURIComponent).join("/")}`;
  return hash ? `${base}#${hash}` : base;
}

function rewriteUrl(
  fromAbsFile: string,
  rawUrl: string,
  collected: LinkedNote[],
): string {
  const res = resolveLink(fromAbsFile, rawUrl);
  switch (res.type) {
    case "note":
      collected.push({ absPath: res.absPath, isDirectoryLink: false });
      return noteOrDirSlugUrl(res.absPath, res.hash);
    case "directory": {
      const readme = path.join(res.absPath, "README.md");
      collected.push({ absPath: readme, isDirectoryLink: true });
      return noteOrDirSlugUrl(readme);
    }
    case "asset":
      return copyAssetToPublic(res.absPath);
    case "external":
    case "anchor":
      return rawUrl;
    default: // "broken"(リンク先が見つからない)もここ
      return "#";
  }
}

function remarkRewriteLinks(fromAbsFile: string, collected: LinkedNote[]) {
  return (tree: MdastLike) => {
    visit(tree, "link", (node) => {
      const n = node as unknown as LinkNode;
      const before = n.url;
      n.url = rewriteUrl(fromAbsFile, before, collected);
      if (n.url === "#" && before !== "#") {
        n.data = {
          ...n.data,
          hProperties: {
            ...n.data?.hProperties,
            className: "broken-link",
            title: `リンク先が見つかりません: ${before}`,
          },
        };
      }
    });
    visit(tree, "image", (node) => {
      const n = node as unknown as ImageNode;
      const res = resolveLink(fromAbsFile, n.url);
      if (res.type === "asset") n.url = copyAssetToPublic(res.absPath);
    });
  };
}

type YoutubeParagraph = {
  type: string;
  children?: Array<{
    type: string;
    url?: string;
    children?: Array<{ type: string; value?: string }>;
  }>;
};

/** スキームと先頭の www. と末尾の / を除いて、URL の見た目の違いをならす。 */
function bareUrl(s: string): string {
  return s
    .trim()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "");
}

/** 段落が「YouTube の URL だけ」なら、その動画を返す。
 *  `[タイトル](URL)` のようにラベルを付けたリンクは、普通のリンクのままにする。 */
function videoOfUrlOnlyParagraph(node: YoutubeParagraph) {
  if (node.type !== "paragraph" || node.children?.length !== 1) return null;
  const link = node.children[0];
  if (link.type !== "link" || !link.url) return null;
  const label = link.children ?? [];
  if (!label.every((c) => c.type === "text")) return null;
  const text = label.map((c) => c.value ?? "").join("");
  if (bareUrl(text) !== bareUrl(link.url)) return null;
  return parseYoutubeUrl(link.url);
}

/** 本文トップレベルで、行に YouTube の URL だけを書いた段落を、サムネ付きの埋め込み枠にする。
 *  リスト・表・引用の中や、文中のリンクは対象外(普通のリンクのまま)。
 *  ルールは .documents/custom-markdown-tags.md、クリックで再生する処理は YoutubeEmbeds.tsx。 */
function remarkYoutubeEmbeds() {
  return (tree: MdastLike) => {
    const root = tree as unknown as { children: YoutubeParagraph[] };
    root.children = root.children.map((node) => {
      const video = videoOfUrlOnlyParagraph(node);
      return video ? { type: "html", value: youtubeEmbedHtml(video) } : node;
    }) as YoutubeParagraph[];
  };
}

const FAILED_TASK_PREFIX = /^\[xx\]\s*/;

/** `- [xx] ...` を FAILED 扱いのタスク項目にする。remark-gfm はこの2文字ブラケットを
 *  チェックボックスとして解釈できず(checked は undefined のまま)、`[xx]` がリテラル
 *  テキストとして残るので、ここでその接頭辞を取り除いて専用クラスを付与する。 */
function remarkFailedTaskList() {
  return (tree: MdastLike) => {
    visit(tree, "listItem", (node) => {
      const item = node as unknown as ListItemNode;
      if (typeof item.checked === "boolean") return;
      const paragraph = item.children?.[0];
      if (paragraph?.type !== "paragraph") return;
      const textNode = paragraph.children?.[0] as TextNode | undefined;
      if (textNode?.type !== "text") return;
      const match = FAILED_TASK_PREFIX.exec(textNode.value);
      if (!match) return;
      textNode.value = textNode.value.slice(match[0].length);
      item.data = {
        ...item.data,
        hProperties: {
          ...item.data?.hProperties,
          className: ["task-list-item", "task-failed"],
        },
      };
    });
  };
}

type PhrasingNode = {
  type: string;
  value?: string;
  data?: { hProperties?: Record<string, unknown> };
  position?: { start: { offset?: number } };
};

/** 1行に書いた `$$…$$` は remark-math では行内の数式になるので、その行に単独で
 *  書かれている場合は GitHub と同じく独立した数式(ディスプレイ表示)にする。 */
function remarkDisplayMath(source: string) {
  return (tree: MdastLike) => {
    visit(tree, "paragraph", (node) => {
      const { children } = node as unknown as { children: PhrasingNode[] };
      children.forEach((child, i) => {
        if (child.type !== "inlineMath") return;
        const offset = child.position?.start.offset;
        if (offset === undefined || !source.startsWith("$$", offset)) return;
        const prev = children[i - 1];
        const next = children[i + 1];
        const startsLine =
          !prev || prev.type === "break" || /\n[ \t]*$/.test(prev.value ?? "");
        const endsLine =
          !next || next.type === "break" || /^[ \t]*\n/.test(next.value ?? "");
        if (!startsLine || !endsLine) return;
        child.data = {
          ...child.data,
          hProperties: {
            ...child.data?.hProperties,
            className: ["language-math", "math-display"],
          },
        };
      });
    });
  };
}

function hastPlainText(node: unknown): string {
  const n = node as { type?: string; value?: string; children?: unknown[] };
  if (n.type === "text") return n.value ?? "";
  if (Array.isArray(n.children)) return n.children.map(hastPlainText).join("");
  return "";
}

/** 本文に H1 が複数あるとき、最初の1つだけ残して2つ目以降を h2 に下げる。
 *  `#` を節の見出しに使った記事でも、ページ内の H1 を1つにそろえるため。
 *  目次(下の rehypeCollectHeadings)より前に走らせるので、下げた見出しは目次に載る。 */
function rehypeDemoteExtraH1() {
  return (tree: MdastLike) => {
    let seenFirst = false;
    visit(tree, "element", (node) => {
      const el = node as unknown as HastElement;
      if (el.tagName !== "h1") return;
      if (!seenFirst) {
        seenFirst = true;
        return;
      }
      el.tagName = "h2";
    });
  };
}

/** rehype-slug が id を振った後の h2/h3 を出現順に集めて、右パネルの目次用データにする。 */
function rehypeCollectHeadings(headings: Heading[]) {
  return (tree: MdastLike) => {
    visit(tree, "element", (node) => {
      const el = node as unknown as HastElement;
      if (el.tagName !== "h2" && el.tagName !== "h3") return;
      const id = el.properties?.id;
      if (typeof id !== "string") return;
      const text = hastPlainText(node).trim();
      if (!text) return;
      headings.push({ id, text, level: el.tagName === "h2" ? 2 : 3 });
    });
  };
}

function rehypeRewriteRawHtml(fromAbsFile: string, collected: LinkedNote[]) {
  return (tree: MdastLike) => {
    visit(tree, "element", (node) => {
      const el = node as unknown as HastElement;
      if (!el.properties) return;
      if (el.tagName === "img" && typeof el.properties.src === "string") {
        const res = resolveLink(fromAbsFile, el.properties.src);
        if (res.type === "asset")
          el.properties.src = copyAssetToPublic(res.absPath);
      }
      if (el.tagName === "a" && typeof el.properties.href === "string") {
        el.properties.href = rewriteUrl(
          fromAbsFile,
          el.properties.href,
          collected,
        );
      }
    });
  };
}

/** 本文トップレベルの最初の段落(paragraph)のプレーンテキストを返す。見出しや、自動生成
 *  インデックスブロック(`<!-- index:start -->`〜`<!-- index:end -->` の html ノードで
 *  挟まれた区間)、テーブル・コードブロック等は対象外にする(SEO description には不向きなため)。 */
function firstParagraphText(tree: MdastLike): string | undefined {
  type RootLike = { children?: { type: string; value?: string }[] };
  const children = (tree as unknown as RootLike).children ?? [];
  let inIndexBlock = false;
  for (const node of children) {
    if (node.type === "html" && typeof node.value === "string") {
      if (/index:start/.test(node.value)) inIndexBlock = true;
      if (/index:end/.test(node.value)) inIndexBlock = false;
      continue;
    }
    if (inIndexBlock || node.type !== "paragraph") continue;
    const text = mdastToString(
      node as Parameters<typeof mdastToString>[0],
    ).trim();
    if (text) return text;
  }
  return undefined;
}

export function processMarkdown(
  absFile: string,
  content: string,
): MarkdownResult {
  const linkedNotes: LinkedNote[] = [];
  const headings: Heading[] = [];

  // remarkParse を2回走らせない: 1回だけ parse した mdast から plainText を取り、
  // 同じツリーをそのまま後続の変換(リンク書き換え→hast→HTML文字列化)にも使い回す。
  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(() => remarkDisplayMath(content))
    .use(remarkFailedTaskList)
    .use(remarkYoutubeEmbeds)
    .use(() => remarkRewriteLinks(absFile, linkedNotes))
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSlug)
    .use(rehypeDemoteExtraH1)
    .use(() => rehypeCollectHeadings(headings))
    .use(() => rehypeRewriteRawHtml(absFile, linkedNotes))
    // 目次に数式の描画結果が混ざらないよう、見出しを集めた後で描画する。
    // strict: false は、数式内の日本語で警告が出ないようにするため
    .use(rehypeKatex, { strict: false })
    .use(rehypeHighlight, HIGHLIGHT_OPTIONS)
    .use(rehypeStringify);

  const mdastTree = processor.parse(content);
  const plainText = mdastToString(mdastTree);
  const excerpt = firstParagraphText(mdastTree);

  const transformedTree = processor.runSync(mdastTree);
  const html = String(processor.stringify(transformedTree));

  return { html, linkedNotes, plainText, excerpt, headings };
}
