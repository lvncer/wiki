import type { Metadata } from "next";
import ArticleLayout from "@/components/article/ArticleLayout";
import MarkdownArticle from "@/components/article/MarkdownArticle";
import { getStaticPage } from "@/lib/content/markdown/static-page";

export const metadata: Metadata = {
  title: "License",
  alternates: { canonical: "/license" },
};

export default function LicensePage() {
  const { html } = getStaticPage("license");

  return (
    <ArticleLayout>
      <MarkdownArticle html={html} />
    </ArticleLayout>
  );
}
