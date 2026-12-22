"use client";

import { useEffect, useState } from "react";

// 見ている人の場所に関係なく、日本時間で表示する。
const JST_FORMAT = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  hourCycle: "h23",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  weekday: "short",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
});

function greetingOf(hour: number): string {
  if (hour >= 5 && hour < 11) return "おはようございます。";
  if (hour >= 11 && hour < 18) return "こんにちは。";
  return "こんばんは。";
}

function partsOf(now: Date) {
  const p = Object.fromEntries(
    JST_FORMAT.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  const pad = (value: string) => value.padStart(2, "0");
  return {
    greeting: greetingOf(Number(p.hour)),
    date: `${p.year}年${p.month}月${p.day}日(${p.weekday})`,
    time: `${pad(p.hour)}時${pad(p.minute)}分${pad(p.second)}秒`,
  };
}

/** 挨拶と、1秒ごとに進む現在の日時。 */
export default function CurrentDateTime() {
  // 静的サイトなので、ビルド時の時刻を HTML に残さない。表示されてから時刻を入れる。
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      setNow(new Date());
      // 秒の変わり目に合わせて次を予約する(1秒間隔だと少しずつずれて、秒が飛んで見える)。
      timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  const parts = now && partsOf(now);

  return (
    // min-h: 時刻が入る前から行の高さを取り、下の内容が動かないようにする(スマホ幅では2行になる)。
    // tabular-nums: 数字の幅をそろえ、秒が進んでも全体の幅が変わらないようにする。
    <p className="pt-8 min-h-[2lh] text-lg leading-relaxed tabular-nums sm:min-h-[1lh]">
      {parts && (
        <time dateTime={now.toISOString()}>
          <span className="inline-block">
            {parts.greeting}本日は {parts.date}
          </span>{" "}
          <span className="inline-block">{parts.time} (JST) です。</span>
        </time>
      )}
    </p>
  );
}
