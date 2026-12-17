import Link from "next/link";
import type { RecentChange } from "@/lib/content/notes/note";
import { notePath } from "@/lib/site";

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Tokyo",
  }).format(new Date(iso));
}

export default function RecentChanges({
  changes,
}: {
  changes: RecentChange[];
}) {
  if (changes.length === 0) return null;

  return (
    <section aria-labelledby="recent-changes-heading" className="mt-8">
      <h2
        id="recent-changes-heading"
        className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400"
      >
        直近の変更履歴(最大5件)
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {changes.map((c) => (
          <li key={c.slug} className="min-w-0">
            <Link
              href={notePath(c.slug)}
              className="block h-full rounded-md border border-ink-200 p-3 text-xs hover:bg-ink-50 dark:border-ink-700 dark:hover:bg-ink-800"
            >
              {/* 「Keys」のようにタイトルだけでは分からない記事があるので、カテゴリも出す */}
              <span className="block text-ink-500 dark:text-ink-400">
                {c.slug.split("/")[0]}
              </span>
              <span className="mt-1 block truncate text-sm font-semibold text-ink-900 dark:text-ink-50">
                {c.title}
              </span>
              <span className="mt-1 block text-ink-500 dark:text-ink-400">
                {formatDate(c.updatedAt)}
                {c.author ? ` · ${c.author}` : ""}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
