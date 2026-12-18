import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/article/ArticleLayout";
import Backlinks from "@/components/article/Backlinks";
import Breadcrumbs from "@/components/article/Breadcrumbs";
import MarkdownArticle from "@/components/article/MarkdownArticle";
import DirectoryListing from "@/components/browse/DirectoryListing";
import ViewHistoryRecorder from "@/components/browse/ViewHistoryRecorder";
import ArticleMeta from "@/components/panels/ArticleMeta";
import JsonLd from "@/components/seo/JsonLd";
import { getAllNotes, getNoteByParams } from "@/lib/content/notes/note";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { noteDescriptionOf, noteMetadata } from "@/lib/seo/metadata";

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
  return noteMetadata(note);
}

export default async function WikiPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug: segments } = await params;
  const note = getNoteByParams(segments);
  if (!note) notFound();

  // 本文に H1 が無い記事(タイトルがファイル名になるもの)にも、ページに1つだけ H1 を持たせる。
  // 見た目は変えない(スクリーンリーダー・検索エンジン向け)。
  const hasH1 = /<h1[\s>]/.test(note.html);
  // 更新日があるのは実ファイルの記事だけ。自動生成のフォルダページには Article を付けない。
  const structuredData = [
    breadcrumbJsonLd(note.slug),
    ...(note.updatedAt ? [articleJsonLd(note, noteDescriptionOf(note))] : []),
  ];

  return (
    <>
      <ArticleMeta
        category={note.category}
        author={note.author}
        updatedAt={note.updatedAt}
        headings={note.headings}
      />
      <ArticleLayout>
        <JsonLd data={structuredData} />
        <Breadcrumbs slug={note.slug} />
        {!hasH1 && <h1 className="sr-only">{note.title}</h1>}
        <DirectoryListing entries={note.children} />
        <MarkdownArticle html={note.html} />
        <Backlinks backlinks={note.backlinks} />
        <ViewHistoryRecorder slug={note.slug} title={note.title} />
      </ArticleLayout>
    </>
  );
}
