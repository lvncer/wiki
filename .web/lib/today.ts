const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

/** 日本時間の今日(YYYY-MM-DD)。ビルド時とブラウザの両方で使う。 */
export function todayInJst(): string {
  return new Date(Date.now() + JST_OFFSET_MS).toISOString().slice(0, 10);
}
