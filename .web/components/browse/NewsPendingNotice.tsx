"use client";

import { useEffect, useState } from "react";

const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

/** 日本時間の今日(YYYY-MM-DD)。 */
function todayInJst(): string {
  return new Date(Date.now() + JST_OFFSET_MS).toISOString().slice(0, 10);
}

/** 今日のニュースがまだ無い時だけ出す一言。
 *  静的サイトではビルドした日の「今日」しか分からないので、表示した時点の日付で判断する。 */
export default function NewsPendingNotice({
  latestDate,
}: {
  /** 一番新しいニュースの日付(YYYY-MM-DD)。1つも無ければ undefined。 */
  latestDate: string | undefined;
}) {
  const [pending, setPending] = useState(latestDate === undefined);

  useEffect(() => {
    if (latestDate === undefined) return;
    const check = () => setPending(latestDate < todayInJst());
    check();
    // 開いたまま日付が変わった時のために、1分ごとに見直す。
    const timer = setInterval(check, 60_000);
    return () => clearInterval(timer);
  }, [latestDate]);

  if (!pending) return null;
  return (
    <p className="text-xs text-ink-500 dark:text-ink-400">
      今日のニュースはまだです。
    </p>
  );
}
