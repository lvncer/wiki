import type { Metadata } from "next";
import {
  getAllNotes,
  getNoteBySlug,
  type NoteRecord,
} from "@/lib/content/notes/note";
import { parentSlugOf } from "@/lib/content/source/slug";
import { notePath, OG_IMAGE, SITE_NAME } from "@/lib/site";

interface PageMetadataInput {
  title: string;
  description: string;
  /** サイト内パス。canonical と og:url になる。 */
  path: string;
  type?: "website" | "article";
  /** true なら app/layout.tsx の title.template(`| lvncerpedia`)を付けない。 */
  absoluteTitle?: boolean;
  /** true なら検索結果に載せない。リンクはたどらせる(子のページを見つけてもらうため)。 */
  noindex?: boolean;
}

/** 全ページ共通のメタデータ。ページ側で `openGraph` を書くと app/layout.tsx の `openGraph` は
 *  丸ごと置き換わるので、og:url / site_name / locale / 画像はここで毎回そろえる。 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  absoluteTitle = false,
  noindex = false,
}: PageMetadataInput): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "ja_JP",
      type,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** 祖先ページのタイトルを近い順に最大 `depth` 個返す。トップ(スラッグ "")は含めない。 */
function ancestorTitles(note: NoteRecord, depth: number): string[] {
  const titles: string[] = [];
  let slug = parentSlugOf(note.slug);
  while (slug && titles.length < depth) {
    const title = getNoteBySlug(slug)?.title;
    if (title && title !== note.title) titles.push(title);
    slug = parentSlugOf(slug);
  }
  return titles;
}

const joinTitle = (note: NoteRecord, ancestors: string[]) =>
  [note.title, ...ancestors].join(" - ");

let parentTitleCounts: Map<string, number> | null = null;

/** 検索結果に出すタイトル。親ページ名を添えて、同名・短い名前のページを区別する。
 *  最上位のカテゴリ(親がトップ)には添えない。親を添えても他のページと同じになるときだけ、
 *  もう1つ上の階層まで添える(例: 作品ごとに同名の `controls` フォルダがある場合)。 */
export function seoTitleOf(note: NoteRecord): string {
  if (!parentTitleCounts) {
    parentTitleCounts = new Map();
    for (const n of getAllNotes()) {
      const key = joinTitle(n, ancestorTitles(n, 1));
      parentTitleCounts.set(key, (parentTitleCounts.get(key) ?? 0) + 1);
    }
  }
  const withParent = joinTitle(note, ancestorTitles(note, 1));
  return (parentTitleCounts.get(withParent) ?? 0) > 1
    ? joinTitle(note, ancestorTitles(note, 2))
    : withParent;
}

/** description が作れなかったページ用の最後の保険。 */
export function noteDescriptionOf(note: NoteRecord): string {
  return note.description ?? `${note.title} についてのノート`;
}

export function noteMetadata(note: NoteRecord): Metadata {
  return pageMetadata({
    title: seoTitleOf(note),
    description: noteDescriptionOf(note),
    path: notePath(note.slug),
    type: "article",
    noindex: note.noindex,
  });
}
