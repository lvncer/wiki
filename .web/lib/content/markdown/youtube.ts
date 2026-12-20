// 行に YouTube の URL だけを書いた段落を、サムネ付きの埋め込み枠にするための部品。
// 書き方のルールは .documents/custom-markdown-tags.md。クリックで再生する処理は
// components/article/enhancers/YoutubeEmbeds.tsx。

export interface YoutubeVideo {
  id: string;
  /** 再生開始位置(秒)。URL の t= / start= から読む。 */
  start?: number;
}

const VIDEO_ID_RE = /^[\w-]{11}$/;
const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
]);

/** `1217` / `1217s` / `20m17s` / `1h2m3s` を秒にする。読めない・0 なら undefined。 */
function parseStartSeconds(raw: string | null): number | undefined {
  if (!raw) return undefined;
  if (/^\d+$/.test(raw)) return Number(raw) || undefined;
  const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(raw);
  if (!m) return undefined;
  const total =
    Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
  return total > 0 ? total : undefined;
}

/** YouTube の動画 URL を ID と開始秒に分ける。動画を指さない URL(チャンネル・再生リストだけ)は null。
 *  `list=` が付いていても、動画 1 本として扱う。 */
export function parseYoutubeUrl(raw: string): YoutubeVideo | null {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;

  let id: string | null | undefined;
  if (url.hostname === "youtu.be") {
    id = url.pathname.split("/")[1];
  } else if (YOUTUBE_HOSTS.has(url.hostname)) {
    id =
      url.pathname === "/watch"
        ? url.searchParams.get("v")
        : /^\/(?:shorts|embed|live)\/([^/]+)/.exec(url.pathname)?.[1];
  }
  if (!id || !VIDEO_ID_RE.test(id)) return null;

  const start = parseStartSeconds(
    url.searchParams.get("t") ?? url.searchParams.get("start"),
  );
  return { id, start };
}

/** YouTube 公式の再生ボタン(赤い角丸に白い三角)。 */
const PLAY_ICON =
  '<svg viewBox="0 0 68 48" aria-hidden="true">' +
  '<path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.2 34 .2 34 .2S12.8.2 7.5 1.7a8.5 8.5 0 0 0-6 6C0 13 0 24 0 24s0 11 1.5 16.3a8.5 8.5 0 0 0 6 6C12.8 47.8 34 47.8 34 47.8s21.2 0 26.5-1.5a8.5 8.5 0 0 0 6-6C68 35 68 24 68 24s0-11-1.5-16.3z" fill="#f00"/>' +
  '<path d="M45 24 27 14v20" fill="#fff"/>' +
  "</svg>";

/** サムネ枠の HTML。JS が動かない時もそのまま YouTube へのリンクとして使える。
 *  動画 ID と開始秒は parseYoutubeUrl で形を確かめた値だけなので、エスケープ不要。 */
export function youtubeEmbedHtml({ id, start }: YoutubeVideo): string {
  const href = `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}` : ""}`;
  const startAttr = start ? ` data-youtube-start="${start}"` : "";
  return (
    `<div class="youtube-embed" data-youtube-id="${id}"${startAttr}>` +
    `<a href="${href}" aria-label="YouTube の動画を再生する">` +
    `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" decoding="async">` +
    PLAY_ICON +
    "</a></div>"
  );
}
