import type { Metadata } from "next";
import ArticleLayout from "@/components/article/ArticleLayout";
import MarkdownArticle from "@/components/article/MarkdownArticle";
import CategoryCards from "@/components/browse/CategoryCards";
import CurrentDateTime from "@/components/browse/CurrentDateTime";
import Featured from "@/components/browse/Featured";
import RecentChanges from "@/components/browse/RecentChanges";
import TodayNews from "@/components/browse/TodayNews";
import ViewHistory from "@/components/browse/ViewHistory";
import JsonLd from "@/components/seo/JsonLd";
import {
  HOME_CATEGORIES,
  HOME_CATEGORY_INTRO,
  HOME_DESCRIPTION,
  HOME_MOTTO,
  HOME_TITLE,
  HOME_WARNING,
} from "@/content/home";
import { getNewsSince } from "@/lib/content/markdown/news";
import {
  getArticleCount,
  getRecentChanges,
  getTopCategories,
} from "@/lib/content/notes/note";
import { websiteJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import { todayInJst } from "@/lib/today";

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  // カードは実在するフォルダから作り、説明だけを content/home.ts から足す。
  const cards = getTopCategories().map((c) => ({
    slug: c.slug,
    ...HOME_CATEGORIES[c.slug],
  }));
  const recentChanges = getRecentChanges(5);
  const newsArticles = Object.fromEntries(
    getNewsSince(todayInJst()).map(({ date, html }) => [
      date,
      // チェックの状態を日付ごとに分ける。毎日同じ文面の項目を書いても、前の日のチェックを引き継がない
      <MarkdownArticle key={date} html={html} taskCheckKey={`/news/${date}`} />,
    ]),
  );

  return (
    <ArticleLayout>
      <JsonLd data={websiteJsonLd()} />
      <div className="text-center">
        <h1 className="font-serif text-4xl font-bold text-ink-900 dark:text-ink-50">
          welcome to lvncerpedia
        </h1>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">
          記事数 {getArticleCount()}
        </p>
      </div>
      <CurrentDateTime />
      <p className="mt-6 text-sm leading-relaxed">
        {HOME_MOTTO}
        <span className="text-[#dc2626] dark:text-[#f87171]">
          {HOME_WARNING}
        </span>
      </p>

      <section aria-labelledby="categories-heading" className="mt-10">
        <h2
          id="categories-heading"
          className="mb-4 text-base font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400"
        >
          Main Categories
        </h2>
        <p className="mb-4 text-sm leading-relaxed">{HOME_CATEGORY_INTRO}</p>
        <CategoryCards cards={cards} />
      </section>

      <TodayNews articles={newsArticles} />
      <Featured />
      <RecentChanges changes={recentChanges} />
      <ViewHistory />
    </ArticleLayout>
  );
}
