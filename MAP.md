# MAP — lvncerpedia

個人 Wiki。wiki/ の Markdown を .web/ が静的サイトにして公開する。
流れ: wiki/*.md → .web が build → out/ → Vercel で公開
リポジトリ: GitHub の `lvncer/wiki`

## ルート

- `wiki/` — 記事本体。9 カテゴリ
- `.web/` — 公開サイト。Next.js 16 / bun / Tailwind / biome
- `.scripts/` — Python 補助。索引生成とトピック同期
- `.github/workflows/` — CI 2 本
- `.documents/` — 運用メモ・手順書・カテゴリ定義
- `README.md` — 公開サイト(pedia.lvncer.dev)への案内

## wiki/ カテゴリ

- `business-administration` — 経営: 戦略・思考法・組織・PM
- `computer-science` — 計算機: CG・OS
- `design` — デザイン: 音・Figma・フォント・ドット絵・発表
- `humanities` — 人文: 英語
- `information` — 情報: AI/LLM・データ
- `liberal-arts` — 教養: 金融・ゲーム・趣味・試験など。最大
- `science` — 理学: 数学・宇宙
- `software-engineering` — 開発: 設計・言語・インフラ・品質など
- `tools` — ツール: 開発環境・ハード・運用
- フォルダのページは README.md。無ければ Web が自動で作る

## .web/ ページ

- `app/page.tsx` — トップ。本文は `content/home.md`
- `app/license/page.tsx` — 本文は `content/license.md`
- `app/wiki/[...slug]/page.tsx` — 記事ページ
- `app/graph/page.tsx` — グラフページ
- `app/layout.tsx` / `not-found.tsx` — 共通の枠と 404
- `app/sitemap.ts` / `robots.ts` — sitemap.xml と robots.txt を生成
- `lib/site.ts` — 公開 URL と記事パス。canonical と sitemap の基準
- `vercel.json` — vercel.app から pedia.lvncer.dev へ恒久リダイレクト

## .web/ 変換処理 (lib/content/)

- `build.ts` — 全記事を読み、HTML・グラフ・検索データを生成
- `markdown.ts` — Markdown → HTML(remark / rehype)
- `links.ts` — 記事内の相対リンクを URL に解決
- `assets.ts` — 記事内の画像等を public/wiki-assets へコピー
- `git.ts` — git 履歴から作成者・最終更新日を取る
- `slug.ts` — ファイルパスと URL スラッグの相互変換
- `fs.ts` — wiki/ の走査とカテゴリ判定
- `static-page.ts` - 専用の固定ページを HTML に変換し返す
- `frontmatter.ts` — frontmatter 分離・H1 取得・index ブロック除去
- `categories.ts` — カテゴリ別の色(Obsidian の設定を移植)
- `next.config.ts`(.web 直下)— dev/build 時に build.ts を実行

## .web/ 画面部品 (components/)

- `article/` — 本文・パンくず・被リンク・コード/表/図の拡張
- `browse/` — グラフ・フォルダ一覧・最近の更新・閲覧履歴
- `panels/` — 左のファイルツリー・右の記事情報(fixed 配置)`
- `layout/` — ヘッダー・検索・テーマ切替・フッター・先頭へ戻る

## .web/ 生成物(すべて git 管理外)

- `.content-cache/` — 内部キャッシュ。notes.json
- `public/generated/` — ブラウザが読む graph.json / search-docs.json / tree.json
- `public/wiki-assets/` — wiki/ からコピーした画像など
- `out/` — 静的書き出しの出力先(`output: "export"`)

## コマンド(.web/ で実行)

- `bun run dev` — 開発サーバー
- `bun run lint` — biome で静的解析
- `bun run format` — biome で整形
- `bun run build` — 静的書き出し。最終確認に使う

## .scripts/ と CI

- `gen_index.py` — フォルダ構造を相対リンクの索引にして README へ書く
- `sync_wiki_topics.py` — 新トピックを repos.yaml の未分類へ追加
- `gen-index.yml` — gen_index.py の手動実行用。push 実行は停止中
- `sync-wiki-topics.yml` — トピック同期 PR を作る。GitHub UI で停止中

## Obsidian 対応(削除済み・Issue #37)

- 削除: index ブロック・親フォルダ README・自動 title・`.obsidian/`
- グラフの線は build.ts がフォルダ構造から作る
- 被リンクは、本文に書かれたリンクだけから作る
- 削除前の状態は git tag `obsidian-snapshot`
- 戻す手順は `.documents/obsidian-restore.md`

## .documents/

- `how-category.md` — カテゴリの考え方
- `custom-markdown-tags.md` — 本文で使える独自の装飾タグ
- `DEPLOYMENT.md` — Vercel 公開手順。Root Directory は `.web`
- `obsidian-restore.md` — Obsidian 対応を元に戻す手順

## 作業ルール(.claude/CLAUDE.md)

- npm は使わず bun を使う
- ブラウザ確認は .web のアプリコードを変えた時だけ
- 記事本文は中央に max-w-4xl 固定。補助パネルは fixed で別置き
