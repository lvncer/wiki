import type { Metadata } from "next";
import ArticleLayout from "@/components/article/ArticleLayout";
import MarkdownArticle from "@/components/article/MarkdownArticle";
import { getStaticPage } from "@/lib/content/markdown/static-page";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "License",
  description: "lvncerpedia のライセンスと、利用するときの条件について。",
  path: "/license",
});

export default function LicensePage() {
  const { html } = getStaticPage("license");

  return (
    <ArticleLayout>
      <MarkdownArticle html={html} />
    </ArticleLayout>
  );
}
