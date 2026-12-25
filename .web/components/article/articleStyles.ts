// 記事本文(Markdown)の見た目は、このファイルで Tailwind のクラスを書き換えて調整する。
//
// 読み方: `prose-h2:mt-[2em]` = 「h2 の」「上の余白を 2em にする」
//   - mt = 上の余白 / mb = 下の余白 / my = 上下の余白
//   - em はその要素自身の文字サイズ基準(h2 を大きくすると余白も広がる)
//   - `inline-code:` や `task-box:` などの別名は app/globals.css の @custom-variant で定義
//
// 注意: 同じ指定を globals.css に CSS で直接書くと、そちらが勝って効かなくなる。
// 文字色(本文・見出し・リンク等)は tailwind.config.ts の typography にある。

/** 全体 */
const base = [
  "prose dark:prose-invert max-w-none",
  "text-sm leading-[1.6]", // 文字サイズ・行間
];

/** 見出し。直後の要素は上の余白が 0 になるので、見出し下の間隔は mb で決まる */
const headings = [
  "prose-h1:text-[2.25em] prose-h1:mt-0 prose-h1:mb-[0.8888889em]",
  "prose-h2:text-[1.5em] prose-h2:mt-[2em] prose-h2:mb-[1em]",
  // GitHub 風の、本文の幅いっぱいに引くグレーの下線
  "prose-h2:pb-[0.3em] prose-h2:border-b prose-h2:border-ink-200 dark:prose-h2:border-ink-700",
  "prose-h3:text-[1.25em] prose-h3:mt-[1.6em] prose-h3:mb-[0.6em]",
  "prose-h4:text-[1em] prose-h4:mt-[1.5em] prose-h4:mb-[0.5em]",
  // 目次から飛んだ時に、固定ヘッダーの下に隠れないようにする
  "[&_:is(h2,h3,h4,h5,h6)]:scroll-mt-[76px]",
];

/** 段落・リスト */
const textAndLists = [
  "body-p:my-[1.25em]", // 段落(リスト内の段落は除く)
  "prose-ul:my-[1.25em] prose-ul:pl-[1.625em]", // 箇条書き全体の上下・字下げ
  "prose-ol:my-[1.25em] prose-ol:pl-[1.625em]", // 番号リスト全体の上下・字下げ
  "prose-li:my-0.5", // 項目の間隔
  "nested-list:my-[0.75em]", // 入れ子リストの前後
  // 項目間に空行があるリストも詰めたい時は "[&_li_p]:my-1" を足す
];

/** 表。上には「並びを戻す」ボタンの行があるので、下より広く見える */
const tables = [
  "prose-table:my-[2em]", // 表の上下
  "prose-table:text-[0.875em] prose-table:leading-[1.7142857]",
  "prose-th:py-[0.5714286em] prose-td:py-[0.5714286em]", // セルの上下(行の高さ)
  "prose-th:px-[0.75em] prose-td:px-[0.75em]", // セルの左右(端の列にも罫線との余白を取る)
  // 外枠と内枠
  "prose-th:border prose-th:border-ink-200 dark:prose-th:border-ink-700",
  "prose-td:border prose-td:border-ink-200 dark:prose-td:border-ink-700",
  "prose-th:bg-ink-50 dark:prose-th:bg-ink-800", // 見出し行の背景
  "table-toolbar:mb-1", // ボタン行と表の間
];

/** コードブロックと図 */
const codeBlocks = [
  "code-block:my-4", // コードブロックの枠の上下
  "diagram:my-4", // Mermaid 図の上下
  "prose-pre:text-[0.875em] prose-pre:leading-[1.7142857]",
  // 下だけ広いのは pre の mb が枠の内側に残るため。上下を揃えるなら prose-pre:mb-0
  "prose-pre:mt-[1.7142857em] prose-pre:mb-[1.7142857em]",
];

/** 引用・区切り線・画像 */
const blocks = [
  "prose-blockquote:my-[1.6em] prose-blockquote:pl-[1em]",
  "prose-hr:my-[3em]",
  "prose-img:my-[2em]",
];

/** 余白を詰める場所。上の指定より優先させる */
const edges = [
  "after-heading:mt-0", // 見出し・区切り線の直後
  "[&>:first-child]:mt-0 [&>:last-child]:mb-0", // 本文の先頭と末尾
];

/** インラインコード(`こういうの`) */
const inlineCode = [
  "inline-code:before:content-none inline-code:after:content-none",
  "inline-code:rounded-[0.3em] inline-code:px-[0.4em] inline-code:py-[0.15em]",
  "inline-code:font-medium",
  "inline-code:text-[#cf222e] inline-code:bg-[rgba(175,184,193,0.2)]",
  "dark:inline-code:text-[#ff7b72] dark:inline-code:bg-[rgba(110,118,129,0.4)]",
];

/** チェックリスト: `- [ ]` `- [x]` と、失敗扱いの `- [xx]`(`[xx]` は操作不可の固定表示) */
const taskList = [
  "task-item:list-none task-item:flex task-item:flex-wrap task-item:items-center",
  // 入れ子のリスト(子のチェックリストや補足の箇条書き)は、箱と文面の右隣ではなく下の行に出し、
  // 字下げは親の箱の幅ぶん(= 親の文面の左端)に揃える。子のチェックボックスは親の文面の真下に来る
  "task-children:basis-full task-children:pl-[calc(1.15rem+0.5em)]",
  // 補足の箇条書きは、・が親の文面の左端に来るようもう一段字下げする(そのままだと・が親の箱と同じ位置になり、ネストに見えない)
  "task-plain-child:ml-[1.25em]",
  // 未チェックの箱
  "task-box:appearance-none task-box:inline-grid task-box:place-content-center",
  "task-box:shrink-0 task-box:size-[1.15rem] task-box:mr-[0.5em]",
  "task-box:cursor-pointer", // TaskCheckboxes が disabled を外して手動で切り替えられる
  "task-box:border-2 task-box:rounded-[0.25rem]",
  "task-box:border-[#9ca3af] dark:task-box:border-[#6b7280]",
  // チェック済み
  "task-box:checked:border-[#16a34a] task-box:checked:bg-[#16a34a]",
  "dark:task-box:checked:border-[#4ade80] dark:task-box:checked:bg-[#4ade80]",
  "task-box:checked:before:content-['✓'] task-box:checked:before:text-white",
  "task-box:checked:before:text-[0.75rem] task-box:checked:before:leading-none",
  // 失敗
  "task-failed:before:content-['✕'] task-failed:before:inline-grid",
  "task-failed:before:place-content-center task-failed:before:shrink-0",
  "task-failed:before:size-[1.15rem] task-failed:before:mr-[0.5em]",
  "task-failed:before:border-2 task-failed:before:rounded-[0.25rem]",
  "task-failed:before:text-white task-failed:before:text-[0.75rem]",
  "task-failed:before:leading-none",
  "task-failed:before:border-[#dc2626] task-failed:before:bg-[#dc2626]",
  "dark:task-failed:before:border-[#f87171] dark:task-failed:before:bg-[#f87171]",
  // リストの上の「3 / 19」。直後のリストは上の余白を消して、数字とリストを近づける
  "task-counter:mt-[1.25em] task-counter:mb-1 task-counter:tabular-nums",
  "task-counter:text-ink-500 dark:task-counter:text-ink-400",
  "[&_.task-counter+*]:mt-0",
];

/** 折りたたみ(<details>) */
const details = [
  "summary-line:cursor-pointer summary-line:list-none summary-line:list-outside",
  "summary-line:[&::-webkit-details-marker]:hidden",
  "summary-line:before:content-['▸'] summary-line:before:inline-block",
  "summary-line:before:w-[1em] summary-line:before:text-[#767676]",
  "[&_details[open]>summary]:before:content-['▾']",
];

/** YouTube の埋め込み(行に URL だけ書いた段落)。16:9 の枠にサムネを敷き、クリックで iframe に差し替わる */
const youtube = [
  "youtube:relative youtube:my-[1.5em] youtube:max-w-2xl",
  "youtube:aspect-video youtube:overflow-hidden youtube:rounded-md youtube:bg-black",
  "youtube-link:block youtube-link:size-full",
  // サムネは 4:3 で上下に黒帯があるので、枠いっぱいに敷いて黒帯を切る
  "youtube-thumb:m-0 youtube-thumb:size-full youtube-thumb:object-cover",
  "[&_.youtube-embed_a:hover_img]:brightness-90",
  // 再生ボタンは枠の中央
  "youtube-play:absolute youtube-play:top-1/2 youtube-play:left-1/2",
  "youtube-play:h-12 youtube-play:w-[68px] youtube-play:-translate-x-1/2 youtube-play:-translate-y-1/2",
  "youtube-play:pointer-events-none",
  "youtube-frame:size-full youtube-frame:border-0",
];

/** 数式(KaTeX)。横に長いものは枠内でスクロールする */
const math = [
  "[&_.katex-display]:overflow-x-auto [&_.katex-display]:overflow-y-hidden",
  "[&_.katex-display]:py-1",
];

/** 独自タグ(.documents/custom-markdown-tags.md)とリンク切れ */
const decorations = [
  "[&_underline]:underline",
  "[&_red]:text-[#dc2626] dark:[&_red]:text-[#f87171]",
  "[&_.broken-link]:text-[#989898] [&_.broken-link]:line-through",
  "[&_.broken-link]:cursor-default",
];

export const ARTICLE_CLASS = [
  base,
  headings,
  textAndLists,
  tables,
  codeBlocks,
  blocks,
  edges,
  inlineCode,
  taskList,
  details,
  youtube,
  math,
  decorations,
]
  .flat()
  .join(" ");
