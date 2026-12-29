import fs from "node:fs";
import path from "node:path";
import { walkMarkdownFiles } from "../source/fs";
import { buildContentData, type NoteRecord } from "./build";

export type { NoteRecord };

const CACHE_FILE = path.resolve(process.cwd(), ".content-cache", "notes.json");

let cache: Map<string, NoteRecord> | null = null;

function load(): Map<string, NoteRecord> {
  if (cache) return cache;
  const notes: NoteRecord[] = fs.existsSync(CACHE_FILE)
    ? JSON.parse(fs.readFileSync(CACHE_FILE, "utf-8"))
    : buildContentData().notes;
  cache = new Map(notes.map((n) => [n.slug, n]));
  return cache;
}

export function getAllNotes(): NoteRecord[] {
  return [...load().values()];
}

export function getNoteBySlug(slug: string): NoteRecord | undefined {
  return load().get(slug);
}

/** ルートの params から記事を引く。Next.js は `;` などを含むセグメントを
 *  エンコードしたまま(steins%3Bgate)渡すので、見つからなければデコードして引き直す。 */
export function getNoteByParams(segments: string[]): NoteRecord | undefined {
  return (
    getNoteBySlug(segments.join("/")) ??
    getNoteBySlug(segments.map(decodeURIComponent).join("/"))
  );
}

/** 記事の総数。wiki/ の .md の数で、README.md も数える。自動生成のフォルダページは含めない。 */
export function getArticleCount(): number {
  return walkMarkdownFiles().length;
}

/** トップレベルカテゴリ(9〜10個)の README 一覧。サイドバー表示用。 */
export function getTopCategories(): { slug: string; title: string }[] {
  return getAllNotes()
    .filter((n) => n.slug !== "" && !n.slug.includes("/"))
    .map((n) => ({ slug: n.slug, title: n.title }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

export interface RecentChange {
  slug: string;
  title: string;
  updatedAt: string;
  author?: string;
}

/** 直近に更新された記事(トップページの「直近の変更履歴」用)。git 情報が無い記事
 *  (合成ページ、shallow clone 時)は対象外。 */
export function getRecentChanges(limit = 10): RecentChange[] {
  return getAllNotes()
    .filter(
      (n): n is NoteRecord & { updatedAt: string } =>
        n.slug !== "" && Boolean(n.updatedAt),
    )
    .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))
    .slice(0, limit)
    .map((n) => ({
      slug: n.slug,
      title: n.title,
      updatedAt: n.updatedAt,
      author: n.author,
    }));
}
