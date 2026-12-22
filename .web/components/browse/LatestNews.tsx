import MarkdownArticle from "@/components/article/MarkdownArticle";
import type { News } from "@/lib/content/markdown/news";
import NewsPendingNotice from "./NewsPendingNotice";

/** "2026-12-23" を「12月23日(水)」にする。 */
function formatNewsDate(date: string): string {
  return new Intl.DateTimeFormat("ja-JP", {
    month: "long",
    day: "numeric",
    weekday: "short",
    timeZone: "UTC", // 日付だけの文字列は UTC の 0 時として読まれるので、そろえる
  }).format(new Date(date));
}

export default function LatestNews({ news }: { news: News | undefined }) {
  return (
    <section aria-labelledby="news-heading" className="mt-10">
      {/* 一言は後から出るので、見出しと同じ行に置いて下の内容が動かないようにする */}
      <div className="mb-4 flex flex-wrap items-baseline gap-x-3">
        <h2
          id="news-heading"
          className="text-base font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400"
        >
          {news ? `${formatNewsDate(news.date)}のニュース` : "ニュース"}
        </h2>
        <NewsPendingNotice latestDate={news?.date} />
      </div>
      {news && (
        // チェックの状態を日付ごとに分ける。毎日同じ文面の項目を書いても、前の日のチェックを引き継がない
        <MarkdownArticle html={news.html} taskCheckKey={`/news/${news.date}`} />
      )}
    </section>
  );
}
