import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { buildContentData } from "./lib/content/notes/build";

buildContentData();

export default function config(phase: string): NextConfig {
  return {
    experimental: {
      agentUpgrade: false,
    },
    // 開発サーバーで export を指定すると、エンコードされた URL とデコード済みの params を
    // Next.js が比較してしまい、日本語などのページがエラーになる。本番ビルドだけ指定する。
    output: phase === PHASE_DEVELOPMENT_SERVER ? undefined : "export",
    images: {
      unoptimized: true,
    },
  };
}
