"use client";

import { useEffect } from "react";
import { createZoomViewer } from "./zoomViewer";

/** これより小さい画像(アイコン等)は、ボタンで隠れてしまうので対象外にする(px)。 */
const MIN_IMAGE_WIDTH = 160;

/** 画像を拡大・移動できる枠に入れる。小さい画像はそのままにする。 */
export function wrapImage(img: HTMLImageElement) {
  // 二重実行と、ページ遷移で外れた要素をスキップ
  if (!img.isConnected || img.closest(".zoom-viewer")) return;
  if (img.naturalWidth < MIN_IMAGE_WIDTH) {
    // 表の中では、小さい画像も枠なしでセルの横幅いっぱいにする
    if (img.closest("td")) img.classList.add("!my-0", "w-full");
    return;
  }

  const content = document.createElement("div");
  const viewer = createZoomViewer(content, { image: true });
  viewer.classList.add("my-[2em]", "[td_&]:my-0");
  img.replaceWith(viewer);
  img.draggable = false;
  content.appendChild(img);
}

export default function ImageViewers() {
  useEffect(() => {
    for (const img of document.querySelectorAll<HTMLImageElement>(
      "article img",
    )) {
      // リンク付きの画像(バナー、バッジ)は、クリックで移動できるまま残す
      if (img.closest("a")) continue;
      if (img.complete) wrapImage(img);
      else img.addEventListener("load", () => wrapImage(img), { once: true });
    }
  }, []);

  return null;
}
