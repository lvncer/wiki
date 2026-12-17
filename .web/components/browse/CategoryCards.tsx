import Link from "next/link";
import { notePath } from "@/lib/site";

export interface CategoryCard {
  slug: string;
  school?: string;
  scope?: string;
}

export default function CategoryCards({ cards }: { cards: CategoryCard[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <li key={card.slug}>
          <Link
            href={notePath(card.slug)}
            className="block h-full rounded-md border border-ink-200 p-4 hover:bg-ink-50 dark:border-ink-700 dark:hover:bg-ink-800"
          >
            <span className="block text-sm font-semibold break-words text-ink-900 dark:text-ink-50">
              {card.slug}
            </span>
            {card.school && (
              <span className="mt-1 block text-xs text-ink-500 dark:text-ink-400">
                {card.school}
              </span>
            )}
            {card.scope && (
              <span className="mt-2 block text-xs leading-relaxed">
                {card.scope}
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
