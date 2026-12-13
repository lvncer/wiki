"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";
import { createZoomViewer } from "./zoomViewer";

let idCounter = 0;

/** 記事内の ```mermaid コードブロックを <pre> から図解用のコンテナへ差し替える(一度だけ)。
 *  元のソースは data-mermaid-source に保持し、テーマ切り替え時の再描画に使う。 */
function convertCodeBlocks() {
  const blocks = Array.from(
    document.querySelectorAll<HTMLElement>(
      "article pre > code.language-mermaid",
    ),
  );
  for (const code of blocks) {
    const pre = code.closest("pre");
    if (!pre) continue;
    const container = document.createElement("div");
    container.dataset.mermaidSource = code.textContent ?? "";
    const viewer = createZoomViewer(container);
    viewer.classList.add("mermaid-diagram");
    pre.replaceWith(viewer);
  }
}

async function renderAll(dark: boolean) {
  const containers = Array.from(
    document.querySelectorAll<HTMLElement>(
      "article [data-mermaid-source]",
    ),
  );
  if (containers.length === 0) return;

  const { default: mermaid } = await import("mermaid");
  mermaid.initialize({
    startOnLoad: false,
    theme: dark ? "dark" : "default",
  });

  for (const container of containers) {
    const source = container.dataset.mermaidSource ?? "";
    try {
      const { svg } = await mermaid.render(`mermaid-${idCounter++}`, source);
      container.innerHTML = svg;
    } catch (err) {
      const message = document.createElement("div");
      message.textContent = `Mermaid の描画に失敗しました: ${(err as Error).message}`;
      message.className = "my-4 text-sm text-red-600 dark:text-red-400";
      (container.closest(".zoom-viewer") ?? container).replaceWith(message);
    }
  }
}

export default function MermaidDiagrams() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";

  useEffect(() => {
    convertCodeBlocks();
    renderAll(dark);
  }, [dark]);

  return null;
}
