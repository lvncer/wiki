import type { Metadata } from "next";
import ArticleLayout from "@/components/article/ArticleLayout";
import MarkdownArticle from "@/components/article/MarkdownArticle";
import DirectoryListing from "@/components/browse/DirectoryListing";
import RecentChanges from "@/components/browse/RecentChanges";
import ViewHistory from "@/components/browse/ViewHistory";
import { getStaticPage } from "@/lib/content/markdown/static-page";
import { getRecentChanges, getTopCategories } from "@/lib/content/notes/note";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const { html } = getStaticPage("home");

  const categories = getTopCategories().map((c) => ({
    kind: "folder" as const,
    slug: c.slug,
    title: c.title,
  }));
  const recentChanges = getRecentChanges(5);

  return (
    <ArticleLayout>
      <MarkdownArticle html={html} />
      <DirectoryListing entries={categories} />
      <RecentChanges changes={recentChanges} />
      <ViewHistory />
    </ArticleLayout>
  );
}
