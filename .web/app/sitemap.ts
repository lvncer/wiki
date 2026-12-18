import type { MetadataRoute } from "next";
import { getAllNotes } from "@/lib/content/notes/note";
import { notePath, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const notes = getAllNotes()
    // noindex の記事は sitemap に載せない(載せると「sitemap にあるのに noindex」と警告される)。
    .filter((n) => n.slug !== "" && !n.noindex)
    .map((n) => ({
      url: `${SITE_URL}${notePath(n.slug)}`,
      // 自動生成のフォルダページは git の更新日が無いので lastmod も出ない。
      lastModified: n.updatedAt,
    }));

  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/graph` },
    { url: `${SITE_URL}/license` },
    ...notes,
  ];
}
