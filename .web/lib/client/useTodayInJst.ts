"use client";

import { useEffect, useState } from "react";
import { todayInJst } from "@/lib/today";

/** 表示している時点の日本時間の今日(YYYY-MM-DD)。
 *  静的サイトの HTML はビルドした日のまま残るので、表示されるまでは undefined。 */
export function useTodayInJst(): string | undefined {
  const [today, setToday] = useState<string>();

  useEffect(() => {
    const check = () => setToday(todayInJst());
    check();
    // 開いたまま日付が変わった時のために、1分ごとに見直す。
    const timer = setInterval(check, 60_000);
    return () => clearInterval(timer);
  }, []);

  return today;
}
