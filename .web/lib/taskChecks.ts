const TASK_CHECKS_STORAGE_KEY_PREFIX = "task-checks:";

/** 記事内チェックボックスの「ユーザーが Markdown のデフォルトから変えたもの」だけを持つ。
 *  キーはタスク項目の文面のハッシュ、値はユーザーが選んだチェック状態。 */
export type TaskCheckOverrides = Record<string, boolean>;

function storageKey(articlePath: string): string {
  return TASK_CHECKS_STORAGE_KEY_PREFIX + articlePath;
}

export function getTaskCheckOverrides(articlePath: string): TaskCheckOverrides {
  try {
    const stored = localStorage.getItem(storageKey(articlePath));
    if (!stored) return {};
    const parsed: unknown = JSON.parse(stored);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed))
      return {};
    return Object.fromEntries(
      Object.entries(parsed).filter(([, v]) => typeof v === "boolean"),
    );
  } catch {
    return {};
  }
}

export function setTaskCheckOverrides(
  articlePath: string,
  overrides: TaskCheckOverrides,
): void {
  try {
    const key = storageKey(articlePath);
    if (Object.keys(overrides).length === 0) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(overrides));
  } catch {
    // localStorage が使えない環境(プライベートモード等)では無視する
  }
}

/** タスク項目の文面(空白を正規化したもの)から FNV-1a 32bit のハッシュを作る。
 *  並び替えや途中への項目追加でもチェック状態がずれないよう、位置ではなく文面で識別するために使う。 */
export function hashTaskText(text: string): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  let hash = 0x811c9dc5;
  for (let i = 0; i < normalized.length; i++) {
    hash ^= normalized.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16);
}
