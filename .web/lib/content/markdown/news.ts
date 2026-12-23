import fs from "node:fs";
import path from "node:path";
import { splitFrontmatter } from "./frontmatter";
import { processMarkdown } from "./markdown";

// 毎日のニュースの置き場所。書き方は .documents/news.md。
// wiki/ の外なので、記事ページ・検索・グラフ・直近の変更履歴には出ない。
const NEWS_DIR = path.resolve(process.cwd(), "content", "news");
const NEWS_FILE_RE = /^(\d{4}-\d{2}-\d{2})\.md$/;

export interface News {
  /** ファイル名の日付(YYYY-MM-DD)。 */
  date: string;
  html: string;
}

/** ニュースはトップページの節(h2)の中に入るので、一番大きい見出しが h3 になるよう全体を下げる。
 *  書く人が `#` と `##` のどちらから始めても、ページの見出しの順序が崩れないようにするため。 */
function nestHeadings(html: string): string {
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  const shift = 3 - Math.min(...levels, 3);
  if (shift === 0) return html;
  return html.replace(
    /<(\/?)h([1-6])(?=[\s>])/g,
    (_, slash, level) => `<${slash}h${Math.min(Number(level) + shift, 6)}`,
  );
}

/** `from`(YYYY-MM-DD)以降の日付のニュース。
 *  先の日付のものも含めて渡し、どれを出すかはブラウザ側(TodayNews.tsx)が今日の日付で選ぶ。
 *  中身がまだ空のファイルは、無いものとして扱う。 */
export function getNewsSince(from: string): News[] {
  if (!fs.existsSync(NEWS_DIR)) return [];

  return fs
    .readdirSync(NEWS_DIR, { recursive: true, encoding: "utf-8" })
    .flatMap((rel) => {
      const date = NEWS_FILE_RE.exec(path.basename(rel))?.[1];
      if (!date || date < from) return [];
      const file = path.join(NEWS_DIR, rel);
      const { content } = splitFrontmatter(fs.readFileSync(file, "utf-8"));
      if (!content.trim()) return [];
      return [
        { date, html: nestHeadings(processMarkdown(file, content).html) },
      ];
    });
}
