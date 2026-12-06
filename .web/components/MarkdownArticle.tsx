import CodeBlockEnhancer from "./CodeBlockEnhancer";
import MermaidDiagrams from "./MermaidDiagrams";
import SortableTables from "./SortableTables";

// 記事本文の見た目調整はここ。値は prose の標準値。
const ARTICLE_CLASS = [
  "prose dark:prose-invert max-w-none",
  "text-sm leading-[1.6]", // 全体の文字サイズ・行間
  "prose-li:my-0.5", // リスト項目の間隔
  "[&_:is(ul,ol)_:is(ul,ol)]:my-[0.75em]", // 入れ子リストの前後
  // 項目間に空行があるリストも詰めたい時は "[&_li_p]:my-1" を足す
].join(" ");

export default function MarkdownArticle({ html }: { html: string }) {
  // コンテンツはリポジトリ所有者自身が書いた信頼済みの Markdown のみ(外部入力なし)。
  return (
    <>
      <article
        className={ARTICLE_CLASS}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <SortableTables />
      <MermaidDiagrams />
      <CodeBlockEnhancer />
    </>
  );
}
