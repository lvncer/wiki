import { ARTICLE_CLASS } from "./articleStyles";
import CodeBlockEnhancer from "./CodeBlockEnhancer";
import MermaidDiagrams from "./MermaidDiagrams";
import SortableTables from "./SortableTables";
import TaskCheckboxes from "./TaskCheckboxes";

export default function MarkdownArticle({ html }: { html: string }) {
  // コンテンツはリポジトリ所有者自身が書いた信頼済みの Markdown のみ(外部入力なし)。
  return (
    <>
      <article
        className={ARTICLE_CLASS}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <SortableTables />
      <TaskCheckboxes />
      <MermaidDiagrams />
      <CodeBlockEnhancer />
    </>
  );
}
