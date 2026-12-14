/** 本番の公開 URL。canonical / sitemap / robots の基準。 */
export const SITE_URL = "https://pedia.lvncer.dev";

/** スラッグを記事ページのパスにする。日本語や `#` などはセグメント単位でエンコードする。 */
export function notePath(slug: string): string {
  return `/wiki/${slug.split("/").map(encodeURIComponent).join("/")}`;
}
