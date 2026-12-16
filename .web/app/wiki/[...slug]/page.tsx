import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/article/ArticleLayout";
import Backlinks from "@/components/article/Backlinks";
import Breadcrumbs from "@/components/article/Breadcrumbs";
import MarkdownArticle from "@/components/article/MarkdownArticle";
import DirectoryListing from "@/components/browse/DirectoryListing";
import ViewHistoryRecorder from "@/components/browse/ViewHistoryRecorder";
import ArticleMeta from "@/components/panels/ArticleMeta";
import { getAllNotes, getNoteByParams } from "@/lib/content/notes/note";
import { notePath } from "@/lib/site";

export function generateStaticParams() {
  return getAllNotes()
    .filter((n) => n.slug !== "")
    .map((n) => ({ slug: n.slug.split("/") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug: segments } = await params;
  const note = getNoteByParams(segments);
  if (!note) return {};

  const description = note.description ?? `${note.title} についてのノート`;
  return {
    title: note.title,
    description,
    alternates: { canonical: notePath(note.slug) },
    openGraph: { title: note.title, description, type: "article" },
  };
}

export default async function WikiPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug: segments } = await params;
  const note = getNoteByParams(segments);
  if (!note) notFound();

  return (
    <>
      <ArticleMeta
        category={note.category}
        author={note.author}
        updatedAt={note.updatedAt}
        headings={note.headings}
      />
      <ArticleLayout>
        <Breadcrumbs slug={note.slug} />
        <DirectoryListing entries={note.children} />
        <MarkdownArticle html={note.html} />
        <Backlinks backlinks={note.backlinks} />
        <ViewHistoryRecorder slug={note.slug} title={note.title} />
      </ArticleLayout>
    </>
  );
}
