import type { Metadata } from "next";
import GraphView from "@/components/browse/GraphView";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "全体グラフ",
  description:
    "lvncerpedia の記事どうしのつながりを、カテゴリごとの色で描いたグラフ。",
  path: "/graph",
});

export default function GraphPage() {
  return (
    // data-wide: グラフは本文より横に広いので、色付きテーマの白い帯も広げる(app/layout.tsx)
    <div data-wide>
      <h1 className="mb-2 font-serif text-2xl font-bold text-ink-900 dark:text-ink-50">
        全体グラフ
      </h1>
      <p className="mb-4 text-sm text-ink-600 dark:text-ink-400">
        ノードをドラッグ・ズーム・ホバーできます。クリックでそのページへ移動します。色はカテゴリ(Obsidian
        のグラフ設定を再現)です。
      </p>
      <GraphView />
    </div>
  );
}
