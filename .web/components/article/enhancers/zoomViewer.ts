// 図や画像を、ドラッグで移動・ホイールで拡大縮小できる枠に入れる。
// 記事本文は HTML 文字列から作られるので、React ではなく DOM を直接組み立てる。

const MIN_SCALE = 0.5;
const MAX_SCALE = 8;
const BUTTON_STEP = 1.25;
/** 移動しすぎて見失わないように、枠の中に必ず残す幅(px)。 */
const KEEP_VISIBLE = 48;

const svg = (path: string) =>
  `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"></path></svg>`;
const ZOOM_IN_ICON = svg("M8 3v10M3 8h10");
const ZOOM_OUT_ICON = svg("M3 8h10");
const FULLSCREEN_ICON = svg("M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4");
const EXIT_FULLSCREEN_ICON = svg("M6 2v4H2M14 6h-4V2M10 14v-4h4M2 10h4v4");

const VIEWPORT_CLASS = [
  "zoom-viewer relative w-full cursor-grab select-none overflow-hidden",
  "rounded-md border border-ink-200 active:cursor-grabbing dark:border-ink-700",
  "[&_img]:!my-0 [&_img]:object-contain",
  "[&_.zoom-stage_svg]:max-h-[70vh]",
  // 全画面: 枠いっぱいに広げる
  "[&:fullscreen]:bg-white dark:[&:fullscreen]:bg-ink-900",
  "[&:fullscreen>.zoom-stage]:h-full",
  "[&:fullscreen_.zoom-content]:h-full",
  "[&:fullscreen_img]:!h-full [&:fullscreen_img]:!w-full [&:fullscreen_img]:!max-h-full",
  "[&:fullscreen_.zoom-stage_svg]:!h-full [&:fullscreen_.zoom-stage_svg]:!max-h-full [&:fullscreen_.zoom-stage_svg]:!max-w-full",
].join(" ");

const BUTTON_CLASS =
  "flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-ink-300 bg-white/90 text-ink-600 shadow-sm hover:bg-ink-50 dark:border-ink-700 dark:bg-ink-900/90 dark:text-ink-300 dark:hover:bg-ink-800";

// 画像は余白なしで枠の横幅いっぱいに出す。ボタンは画像に重なるので、ホバー中だけ見せる。
// Tailwind の `hover:` はタッチ端末で効かないため、`:hover` を直接書く(タップで出る)
const IMAGE_STAGE_CLASS = "[&_img]:!w-full";
const IMAGE_TOOLBAR_CLASS = [
  "pointer-events-none opacity-0",
  "[.zoom-viewer:hover>&]:pointer-events-auto [.zoom-viewer:hover>&]:opacity-100",
  "focus-within:pointer-events-auto focus-within:opacity-100",
].join(" ");

function createButton(
  label: string,
  icon: string,
  onClick: () => void,
): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = BUTTON_CLASS;
  button.innerHTML = icon;
  button.setAttribute("aria-label", label);
  button.title = label;
  button.addEventListener("click", onClick);
  return button;
}

/** `content` を入れる枠を作って返す。呼び出し側が DOM の好きな位置に差し込む。 */
export function createZoomViewer(
  content: HTMLElement,
  { image = false } = {},
): HTMLElement {
  const viewport = document.createElement("div");
  viewport.className = VIEWPORT_CLASS;

  const stage = document.createElement("div");
  stage.className = `zoom-stage w-full origin-top-left ${image ? IMAGE_STAGE_CLASS : "p-3 pb-12"}`;
  content.classList.add(
    "zoom-content",
    "flex",
    "w-full",
    "items-center",
    "justify-center",
  );
  stage.appendChild(content);

  let x = 0;
  let y = 0;
  let scale = 1;

  const apply = () => {
    stage.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    // 等倍のままなら、スマホの縦スワイプはページのスクロールに使えるようにする
    const moved = x !== 0 || y !== 0 || scale !== 1;
    viewport.style.touchAction =
      moved || document.fullscreenElement === viewport ? "none" : "pan-y";
  };

  const keepVisible = () => {
    const target = content.firstElementChild ?? content;
    const c = target.getBoundingClientRect();
    const v = viewport.getBoundingClientRect();
    if (c.width === 0 || c.height === 0) return;
    const before = [x, y];
    if (c.right < v.left + KEEP_VISIBLE) x += v.left + KEEP_VISIBLE - c.right;
    if (c.left > v.right - KEEP_VISIBLE) x -= c.left - v.right + KEEP_VISIBLE;
    if (c.bottom < v.top + KEEP_VISIBLE) y += v.top + KEEP_VISIBLE - c.bottom;
    if (c.top > v.bottom - KEEP_VISIBLE) y -= c.top - v.bottom + KEEP_VISIBLE;
    if (x !== before[0] || y !== before[1]) apply();
  };

  const pan = (dx: number, dy: number) => {
    x += dx;
    y += dy;
    apply();
    keepVisible();
  };

  /** 枠内の座標 (px, py) を固定したまま拡大縮小する。 */
  const zoomAt = (px: number, py: number, factor: number) => {
    const next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale * factor));
    const ratio = next / scale;
    x = px - ratio * (px - x);
    y = py - ratio * (py - y);
    scale = next;
    apply();
    keepVisible();
  };

  const zoomAtCenter = (factor: number) =>
    zoomAt(viewport.clientWidth / 2, viewport.clientHeight / 2, factor);

  const reset = () => {
    x = 0;
    y = 0;
    scale = 1;
    apply();
  };

  const localPoint = (clientX: number, clientY: number) => {
    const rect = viewport.getBoundingClientRect();
    return { px: clientX - rect.left, py: clientY - rect.top };
  };

  viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      // deltaMode 1 は行単位。ctrlKey はトラックパッドのピンチで、値が小さいので強めに効かせる
      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      const clamped = Math.min(100, Math.max(-100, delta));
      const { px, py } = localPoint(e.clientX, e.clientY);
      zoomAt(px, py, Math.exp(-clamped * (e.ctrlKey ? 0.01 : 0.002)));
    },
    { passive: false },
  );

  // ドラッグで移動、指2本でピンチ
  const pointers = new Map<number, { x: number; y: number }>();
  const isOnButton = (target: EventTarget | null) =>
    target instanceof Element && target.closest("button") !== null;

  viewport.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || isOnButton(e.target)) return;
    viewport.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  });

  viewport.addEventListener("pointermove", (e) => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    const other = [...pointers].find(([id]) => id !== e.pointerId)?.[1];
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (!other) {
      pan(e.clientX - prev.x, e.clientY - prev.y);
      return;
    }
    const before = Math.hypot(prev.x - other.x, prev.y - other.y);
    const after = Math.hypot(e.clientX - other.x, e.clientY - other.y);
    if (before === 0) return;
    const { px, py } = localPoint(
      (e.clientX + other.x) / 2,
      (e.clientY + other.y) / 2,
    );
    zoomAt(px, py, after / before);
    pan((e.clientX - prev.x) / 2, (e.clientY - prev.y) / 2);
  });

  const release = (e: PointerEvent) => pointers.delete(e.pointerId);
  viewport.addEventListener("pointerup", release);
  viewport.addEventListener("pointercancel", release);

  viewport.addEventListener("dblclick", (e) => {
    if (!isOnButton(e.target)) reset();
  });

  const toolbar = document.createElement("div");
  toolbar.className = `absolute right-2 bottom-2 flex gap-1 ${image ? IMAGE_TOOLBAR_CLASS : ""}`;
  toolbar.append(
    createButton("拡大", ZOOM_IN_ICON, () => zoomAtCenter(BUTTON_STEP)),
    createButton("縮小", ZOOM_OUT_ICON, () => zoomAtCenter(1 / BUTTON_STEP)),
  );

  // iPhone の Safari など、要素の全画面表示が使えない環境ではボタンを出さない
  if (document.fullscreenEnabled) {
    const fullscreen = createButton("全画面", FULLSCREEN_ICON, () => {
      if (document.fullscreenElement === viewport) document.exitFullscreen();
      else
        viewport.requestFullscreen().catch((err) => {
          console.warn("全画面表示にできませんでした", err);
        });
    });
    viewport.addEventListener("fullscreenchange", () => {
      const active = document.fullscreenElement === viewport;
      const label = active ? "全画面を終了" : "全画面";
      fullscreen.innerHTML = active ? EXIT_FULLSCREEN_ICON : FULLSCREEN_ICON;
      fullscreen.setAttribute("aria-label", label);
      fullscreen.title = label;
      reset();
    });
    toolbar.appendChild(fullscreen);
  }

  viewport.append(stage, toolbar);
  apply();
  return viewport;
}
