import { ARTICLE_CLASS } from "./articleStyles";
import CodeBlockEnhancer from "./enhancers/CodeBlockEnhancer";
import ImageViewers from "./enhancers/ImageViewers";
import MermaidDiagrams from "./enhancers/MermaidDiagrams";
import SortableTables from "./enhancers/SortableTables";
import TaskCheckboxes from "./enhancers/TaskCheckboxes";
import YoutubeEmbeds from "./enhancers/YoutubeEmbeds";

export default function MarkdownArticle({
  html,
  taskCheckKey,
}: {
  html: string;
  /** チェックの状態を保存するキー。省略するとページのパスになる。 */
  taskCheckKey?: string;
}) {
  // コンテンツはリポジトリ所有者自身が書いた信頼済みの Markdown のみ(外部入力なし)。
  return (
    <>
      <article
        className={ARTICLE_CLASS}
        // biome-ignore lint/security/noDangerouslySetInnerHtml: ビルド時にリポジトリ内の Markdown から生成した信頼済み HTML のみ(外部入力なし)
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <SortableTables />
      <TaskCheckboxes storageKey={taskCheckKey} />
      <MermaidDiagrams />
      <ImageViewers />
      <CodeBlockEnhancer />
      <YoutubeEmbeds />
    </>
  );
}
