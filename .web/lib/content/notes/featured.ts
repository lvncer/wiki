import type { NoteRecord } from "./build";

export interface FeaturedArticle {
  slug: string;
  title: string;
  category?: string;
  description?: string;
}

export interface FeaturedPhoto {
  src: string;
  /** 写真を載せている記事。 */
  slug: string;
  title: string;
}

export interface FeaturedCandidates {
  articles: FeaturedArticle[];
  photos: FeaturedPhoto[];
}

// copyAssetToPublic が返すパス = リポジトリ内の画像。外部サイトの画像は含めない。
const REPO_IMAGE_RE = /<img\b[^>]*?\ssrc="(\/wiki-assets\/[^"]+)"/g;

/** トップの「今日の記事」「今日の写真」の候補。どれを出すかは表示する側が日付で選ぶ。
 *  `notes` には実在する .md だけを渡す。wiki/README.md(slug が空)は記事ページが無いので外す。 */
export function collectFeatured(notes: NoteRecord[]): FeaturedCandidates {
  const articles: FeaturedArticle[] = [];
  const photos = new Map<string, FeaturedPhoto>();

  for (const { slug, title, category, description, html } of notes) {
    if (slug === "") continue;
    articles.push({ slug, title, category, description });

    const visible = html.replace(/<!--[\s\S]*?-->/g, "");
    for (const [, src] of visible.matchAll(REPO_IMAGE_RE)) {
      if (!photos.has(src)) photos.set(src, { src, slug, title });
    }
  }

  return { articles, photos: [...photos.values()] };
}
