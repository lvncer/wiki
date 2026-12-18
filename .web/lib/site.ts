/** 本番の公開 URL。canonical / sitemap / robots の基準。 */
export const SITE_URL = "https://pedia.lvncer.dev";

/** サイト名と別名。title・OG・構造化データ(WebSite)で使う。 */
export const SITE_NAME = "lvncerpedia";
export const SITE_ALT_NAME = "lvncer wiki";

/** 全ページ共通の OG 画像(public/og.png)。ページごとには生成しない(生成物を増やさない: Issue #43)。 */
export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};

/** スラッグを記事ページのパスにする。日本語や `#` などはセグメント単位でエンコードする。 */
export function notePath(slug: string): string {
  return `/wiki/${slug.split("/").map(encodeURIComponent).join("/")}`;
}

/** パンくずの並び。画面(Breadcrumbs)と構造化データ(BreadcrumbList)で同じものを使う。 */
export function breadcrumbsOf(slug: string): { href: string; label: string }[] {
  const crumbs = [{ href: "/", label: SITE_NAME }];
  let acc = "";
  for (const seg of slug.split("/").filter(Boolean)) {
    acc = acc ? `${acc}/${seg}` : seg;
    crumbs.push({ href: notePath(acc), label: seg });
  }
  return crumbs;
}
