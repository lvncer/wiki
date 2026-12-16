import fs from "node:fs";
import path from "node:path";
import { splitFrontmatter } from "../markdown/frontmatter";
import { processMarkdown } from "../markdown/markdown";

// ルートの README.md(Obsidian / .scripts/gen_index.py 用)とは別の、
// サイト専用の固定ページ(.web/content/*.md)。.web/ 内なので gen_index.py / sync_wiki_topics.py には影響しない。
export interface StaticPage {
  title: string;
  html: string;
}

export function getStaticPage(name: "home" | "license"): StaticPage {
  const file = path.resolve(process.cwd(), "content", `${name}.md`);
  const raw = fs.readFileSync(file, "utf-8");
  const { data, content } = splitFrontmatter(raw);
  const { html } = processMarkdown(file, content);
  const title = typeof data.title === "string" ? data.title : "lvncerpedia";
  return { title, html };
}
