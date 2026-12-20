"use client";

import { useEffect } from "react";

const EMBED_ORIGIN = "https://www.youtube-nocookie.com/embed/";

/** サムネ枠を、再生中の iframe に差し替える。 */
function play(box: HTMLElement) {
  const id = box.dataset.youtubeId;
  if (!id) return;

  const params = new URLSearchParams({ autoplay: "1", rel: "0" });
  if (box.dataset.youtubeStart) params.set("start", box.dataset.youtubeStart);

  const iframe = document.createElement("iframe");
  iframe.src = `${EMBED_ORIGIN}${id}?${params}`;
  iframe.title = "YouTube の動画";
  iframe.allow =
    "autoplay; encrypted-media; picture-in-picture; clipboard-write";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  box.replaceChildren(iframe);
}

/** 記事内の YouTube サムネ枠(`.youtube-embed`)を、クリックで再生できるようにする。
 *  サムネは markdown.ts がビルド時に出力済み。ここはクリックの後付けだけで、
 *  JS が動かない時や、Cmd/Ctrl/Shift/中クリックの時は、ふつうの YouTube リンクとして動く。 */
export default function YoutubeEmbeds() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest("article .youtube-embed a");
      const box = link?.closest<HTMLElement>(".youtube-embed");
      if (!box) return;
      e.preventDefault();
      play(box);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
