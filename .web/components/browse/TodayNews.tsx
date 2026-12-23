"use client";

import { Fragment, type ReactNode, useEffect, useState } from "react";
import { todayInJst } from "@/lib/today";

/** "2026-12-23" を「12月23日(水)」にする。 */
function formatNewsDate(date: string): string {
  return new Intl.DateTimeFormat("ja-JP", {
    month: "long",
    day: "numeric",
    weekday: "short",
    timeZone: "UTC", // 日付だけの文字列は UTC の 0 時として読まれるので、そろえる
  }).format(new Date(date));
}

/** 今日のニュース。今日の分が無ければ「まだです」とだけ出し、前の日のものは出さない。
 *  静的サイトの HTML はビルドした日のまま残るので、どれを出すかは表示した時点の日付で決める。 */
export default function TodayNews({
  articles,
}: {
  /** 日付(YYYY-MM-DD)ごとの本文。 */
  articles: Record<string, ReactNode>;
}) {
  // 日付が分かるまでは本文を出さない(前の日のニュースが一瞬見えるのを防ぐ)。
  const [today, setToday] = useState<string>();

  useEffect(() => {
    const check = () => setToday(todayInJst());
    check();
    // 開いたまま日付が変わった時のために、1分ごとに見直す。
    const timer = setInterval(check, 60_000);
    return () => clearInterval(timer);
  }, []);

  const article = today && articles[today];

  return (
    <section aria-labelledby="news-heading" className="mt-10">
      <div className="py-4 flex flex-wrap items-baseline gap-x-3">
        <h2
          id="news-heading"
          className="text-lg font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400"
        >
          {today ? `${formatNewsDate(today)}のニュース` : "ニュース"}
        </h2>
        {today && !article && (
          <p className="text-xs text-ink-500 dark:text-ink-400">
            今日のニュースはまだです。
          </p>
        )}
      </div>
      {/* key: 日付が変わったら作り直す(図やチェック項目の後付け処理をやり直すため) */}
      {article && <Fragment key={today}>{article}</Fragment>}
    </section>
  );
}
