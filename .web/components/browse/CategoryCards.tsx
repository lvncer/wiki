import Link from "next/link";
import { notePath } from "@/lib/site";

export interface CategoryCard {
  slug: string;
  school?: string;
  scope?: string;
}

export default function CategoryCards({ cards }: { cards: CategoryCard[] }) {
  return (
    // 枠で囲むと文章量の差が「箱の大きさの差」に見えるので、上罫線だけで区切る。
    <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <li key={card.slug}>
          <Link
            href={notePath(card.slug)}
            className="group block border-t border-ink-200 pt-3 dark:border-ink-700"
          >
            <span className="block text-sm font-semibold break-words text-ink-900 group-hover:underline dark:text-ink-50">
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
