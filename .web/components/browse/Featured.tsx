"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { wrapImage } from "@/components/article/enhancers/ImageViewers";
import { useTodayInJst } from "@/lib/client/useTodayInJst";
import type { FeaturedCandidates } from "@/lib/content/notes/featured";
import { pickForDate } from "@/lib/daily";
import { notePath } from "@/lib/site";

const HEADING_CLASS =
  "mb-4 text-lg font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400";

/** 記事の画像と同じ操作ができる写真。
 *  枠に入れる時に img を移すので、React には空の div だけを持たせ、中身は DOM で組み立てる。 */
function ZoomablePhoto({ src, alt }: { src: string; alt: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const img = document.createElement("img");
    img.alt = alt;
    img.className = "max-w-full";
    img.addEventListener("load", () => wrapImage(img), { once: true });
    img.src = src;
    host.current?.replaceChildren(img);
  }, [src, alt]);

  return <div ref={host} className="[&_.zoom-viewer]:my-0" />;
}

/** 今日の記事と今日の写真。候補は全記事分あるので、HTML に埋め込まず後から読む。 */
export default function Featured() {
  const today = useTodayInJst();
  const [candidates, setCandidates] = useState<FeaturedCandidates>();

  useEffect(() => {
    fetch("/generated/featured.json")
      .then((r) => {
        if (!r.ok) throw new Error(`featured.json: ${r.status}`);
        return r.json() as Promise<FeaturedCandidates>;
      })
      .then(setCandidates)
      // 無くても他の内容は読めるので、欄を出さないだけにする。
      .catch(console.error);
  }, []);

  if (!today || !candidates) return null;

  const article = pickForDate(candidates.articles, today, (a) => a.slug);
  const photo = pickForDate(candidates.photos, today, (p) => p.src);

  return (
    <>
      {article && (
        <section aria-labelledby="featured-article-heading" className="mt-10">
          <h2 id="featured-article-heading" className={HEADING_CLASS}>
            今日の記事
          </h2>
          {article.category && (
            <p className="text-xs text-ink-500 dark:text-ink-400">
              {article.category}
            </p>
          )}
          <h3 className="mt-1 text-base font-semibold break-words text-ink-900 dark:text-ink-50">
            {article.title}
          </h3>
          {article.description && (
            <p className="mt-2 text-sm leading-relaxed break-words">
              {article.description}
            </p>
          )}
          <Link
            href={notePath(article.slug)}
            className="mt-2 inline-block text-sm underline"
          >
            続きを読む
          </Link>
        </section>
      )}

      {photo && (
        <section aria-labelledby="featured-photo-heading" className="mt-10">
          <h2 id="featured-photo-heading" className={HEADING_CLASS}>
            今日の写真
          </h2>
          <figure>
            <ZoomablePhoto src={photo.src} alt={photo.title} />
            <figcaption className="mt-2 text-xs text-ink-500 dark:text-ink-400">
              <Link href={notePath(photo.slug)} className="hover:underline">
                {photo.title}
              </Link>
            </figcaption>
          </figure>
        </section>
      )}
    </>
  );
}
