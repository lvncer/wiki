"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  type ComponentType,
  type Ref,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type {
  ForceGraphMethods,
  ForceGraphProps,
  NodeObject,
} from "react-force-graph-2d";
import type {
  GraphData,
  GraphLink,
  GraphNode,
} from "@/lib/content/notes/graph";

type GraphMethods = ForceGraphMethods<GraphNode, GraphLink>;
type GraphProps = ForceGraphProps<GraphNode, GraphLink> & {
  ref?: Ref<GraphMethods>;
};

// Canvas / window に依存するため SSR 禁止。react-force-graph-2d のデフォルトエクスポートは
// ジェネリック関数で、動的 import(next/dynamic)だと型引数を推論できないため、
// このグラフ用の props 型(GraphProps)を明示して付け直す。
const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), {
  ssr: false,
}) as unknown as ComponentType<GraphProps>;

// force-graph は初期化後に link.source / link.target を id 文字列からノードオブジェクトへ
// 置き換えるため、どちらの形でも id を取り出せるようにする。
function endpointId(end: string | { id?: string | number }): string {
  return typeof end === "string" ? end : String(end.id);
}

function addNeighbor(
  map: Map<string, Set<string>>,
  from: string,
  to: string,
): void {
  let neighbors = map.get(from);
  if (!neighbors) {
    neighbors = new Set();
    map.set(from, neighbors);
  }
  neighbors.add(to);
}

function hrefFor(slug: string): string {
  return slug === ""
    ? "/"
    : `/wiki/${slug.split("/").map(encodeURIComponent).join("/")}`;
}

export default function GraphView() {
  const [data, setData] = useState<GraphData | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  const router = useRouter();
  // ForceGraph2D は動的 import なので、data が届いた時点ではまだマウントされていない。
  // useRef だと「ref が入った」ことを effect で検知できないため、コールバック ref で state に取り込む。
  const [fg, setFg] = useState<GraphMethods | null>(null);
  const neighborsRef = useRef<Map<string, Set<string>>>(new Map());
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    fetch("/generated/graph.json")
      .then((r) => r.json())
      .then((d: GraphData) => {
        const map = new Map<string, Set<string>>();
        for (const l of d.links) {
          addNeighbor(map, l.source, l.target);
          addNeighbor(map, l.target, l.source);
        }
        neighborsRef.current = map;
        // ルート(トップページ, id === "")をグラフの中心に固定する。
        // force-graph はノードオブジェクトをそのまま書き換えるので、fx/fy を直接足して固定する。
        // マウント待ちが要らないよう、グラフに渡す前のデータ側で設定する。
        const root = d.nodes.find((n) => n.id === "");
        if (root) Object.assign(root, { fx: 0, fy: 0 });
        setData(d);
      });
  }, []);

  // コンテナの実サイズを明示的に ForceGraph2D へ渡す。
  // 渡さないと canvas が内部デフォルト値で描画され、親の範囲を無視して右側に広がり続けるバグになる。
  // container 要素はデータ読み込み完了後にしか DOM に存在しないため、data を依存配列に含める。
  // biome-ignore lint/correctness/useExhaustiveDependencies: data 自体は使わないが、マウント後に再実行するためのトリガーとして必要
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [data]);

  useEffect(() => {
    if (!fg) return;
    // 旧 .obsidian/graph.json(tag obsidian-snapshot)の linkDistance:250 / repelStrength:10 に近づけた物理パラメータ
    fg.d3Force("link")?.distance(90);
    fg.d3Force("charge")?.strength(-50);
    // すでにシミュレーションが動き出していても、新しいパラメータで再計算させる。
    fg.d3ReheatSimulation();
  }, [fg]);

  const isDimmed = useCallback(
    (id: string) => {
      // ルートの id は空文字("")なので、falsy 判定ではなく null かどうかで「ホバーなし」を見分ける。
      if (hoverId === null) return false;
      if (id === hoverId) return false;
      return !neighborsRef.current.get(hoverId)?.has(id);
    },
    [hoverId],
  );

  if (!data) {
    return (
      <div className="p-8 text-sm text-ink-500 dark:text-ink-400">
        グラフを読み込み中…
      </div>
    );
  }

  const dimmedNodeColor = dark ? "#4a4a4a" : "#e2e2e2";
  const linkColor = dark ? "#4a4a4a" : "#c7c7c7";

  return (
    <div
      ref={containerRef}
      className="h-[calc(100vh-10rem)] w-full overflow-hidden border border-ink-200 dark:border-ink-700"
    >
      <ForceGraph2D
        ref={setFg}
        width={size.width || undefined}
        height={size.height || undefined}
        graphData={data}
        backgroundColor={dark ? "#161616" : "#ffffff"}
        nodeId="id"
        nodeLabel={(n: NodeObject<GraphNode>) =>
          `${n.title}${n.category ? ` (${n.category})` : ""}`
        }
        nodeRelSize={4}
        nodeColor={(n: NodeObject<GraphNode>) =>
          isDimmed(n.id) ? dimmedNodeColor : n.color
        }
        linkColor={() => linkColor}
        linkWidth={(l) =>
          isDimmed(endpointId(l.source)) || isDimmed(endpointId(l.target))
            ? 0.3
            : 1
        }
        linkDirectionalArrowLength={0}
        d3VelocityDecay={0.35}
        cooldownTime={6000}
        onEngineStop={() => {
          if (!fg) return;
          fg.zoomToFit(400, 40);
          // zoomToFit は全ノードの重心に合わせるため、ルートが中心からずれることがある。
          // ズーム倍率はそのままに、ルート (0, 0) へ中心を合わせ直す。
          setTimeout(() => fg.centerAt(0, 0, 200), 420);
        }}
        onNodeHover={(n) => setHoverId(n ? n.id : null)}
        onNodeClick={(n) => router.push(hrefFor(n.id))}
      />
    </div>
  );
}
