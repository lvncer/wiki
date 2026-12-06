"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** 左右の固定パネル(ファイルツリー/記事情報)で共通の幅の仕様。
 *  最小幅 = 現行の固定幅(w-56 = 224px)、最大幅 = 最小幅の2倍。 */
export const PANEL_MIN_WIDTH = 224;
export const PANEL_MAX_WIDTH = PANEL_MIN_WIDTH * 2;

const clampWidth = (w: number) =>
  Math.min(PANEL_MAX_WIDTH, Math.max(PANEL_MIN_WIDTH, w));

/** ドラッグで幅を変えられるパネル用のフック。
 *  - handleSide: リサイズハンドルがパネルのどちら側の縁にあるか。
 *    "right" なら右へドラッグで広がり(左パネル)、"left" なら左へドラッグで広がる(右パネル)。
 *  - load / save: 幅の保存先(localStorage)。load は初回マウント後にだけ呼ぶ。 */
export function useResizableWidth({
  handleSide,
  load,
  save,
}: {
  handleSide: "left" | "right";
  load: (defaultWidth: number) => number;
  save: (width: number) => void;
}) {
  const [width, setWidth] = useState(PANEL_MIN_WIDTH);
  const [isResizing, setIsResizing] = useState(false);
  const resizeStartRef = useRef<{ startX: number; startWidth: number } | null>(
    null,
  );
  const direction = handleSide === "right" ? 1 : -1;

  // 初回マウント後にだけ localStorage の実際の設定へ切り替える(ThemeToggle の mounted ガードと同じ発想)。
  useEffect(() => {
    setWidth(clampWidth(load(PANEL_MIN_WIDTH)));
  }, [load]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      e.preventDefault();
      resizeStartRef.current = { startX: e.clientX, startWidth: width };
      setIsResizing(true);
    },
    [width],
  );

  useEffect(() => {
    const start = resizeStartRef.current;
    if (!isResizing || !start) return;

    let latest = start.startWidth;

    const handlePointerMove = (e: PointerEvent) => {
      latest = clampWidth(
        start.startWidth + direction * (e.clientX - start.startX),
      );
      setWidth(latest);
    };

    const handlePointerUp = () => {
      resizeStartRef.current = null;
      setIsResizing(false);
      save(latest);
    };

    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerup", handlePointerUp);
    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isResizing, direction, save]);

  return { width, isResizing, handlePointerDown };
}
