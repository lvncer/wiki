/** 文字列を 32bit の値にする(FNV-1a の後、ビットをよくかき混ぜる)。 */
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  }
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}

/** `date`(YYYY-MM-DD)の1件を選ぶ。同じ日なら同じものになる。
 *  「日数 ÷ 件数の余り」にすると、記事を1本足して push しただけで当日の選択が変わる。
 *  候補ごとに点数を付けて最大のものを採れば、足したものが当たらない限り変わらない。 */
export function pickForDate<T>(
  items: T[],
  date: string,
  keyOf: (item: T) => string,
): T | undefined {
  let picked: T | undefined;
  let best = -1;
  for (const item of items) {
    const score = hash(`${date} ${keyOf(item)}`);
    if (score > best) {
      picked = item;
      best = score;
    }
  }
  return picked;
}
