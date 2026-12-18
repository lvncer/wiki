import Link from "next/link";
import { breadcrumbsOf } from "@/lib/site";

export default function Breadcrumbs({ slug }: { slug: string }) {
  if (slug === "") return null;
  const crumbs = breadcrumbsOf(slug);
  return (
    <nav
      aria-label="breadcrumb"
      className="mb-4 text-sm text-ink-500 dark:text-ink-400"
    >
      {crumbs.map((c, i) => (
        <span key={c.href}>
          {i > 0 && <span className="mx-1">/</span>}
          {i === crumbs.length - 1 ? (
            <span className="text-ink-700 dark:text-ink-300">{c.label}</span>
          ) : (
            <Link href={c.href} className="hover:underline">
              {c.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
