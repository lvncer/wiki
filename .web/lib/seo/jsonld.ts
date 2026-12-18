import type { NoteRecord } from "@/lib/content/notes/note";
import {
  breadcrumbsOf,
  notePath,
  OG_IMAGE,
  SITE_ALT_NAME,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const CONTEXT = "https://schema.org";

const absolute = (path: string) => `${SITE_URL}${path}`;

/** トップページ用。「lvncer wiki」でも見つけてもらえるよう別名を持たせる。 */
export function websiteJsonLd() {
  return {
    "@context": CONTEXT,
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: [SITE_ALT_NAME],
    url: absolute("/"),
    inLanguage: "ja",
  };
}

/** 画面のパンくず(components/article/Breadcrumbs.tsx)と同じ並び。 */
export function breadcrumbJsonLd(slug: string) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbsOf(slug).map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: absolute(crumb.href),
    })),
  };
}

/** 記事用。wiki には技術以外(ゲーム・金融・英語など)も多いので TechArticle ではなく Article。
 *  作成日・更新日・作成者は git 履歴から取るので、shallow clone では undefined になり出力から落ちる。 */
export function articleJsonLd(note: NoteRecord, description: string) {
  const url = absolute(notePath(note.slug));
  return {
    "@context": CONTEXT,
    "@type": "Article",
    headline: note.title.slice(0, 110),
    description,
    url,
    mainEntityOfPage: url,
    inLanguage: "ja",
    image: absolute(OG_IMAGE.url),
    datePublished: note.createdAt,
    dateModified: note.updatedAt,
    author: note.author ? { "@type": "Person", name: note.author } : undefined,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absolute("/") },
  };
}
