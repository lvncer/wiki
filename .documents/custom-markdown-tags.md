# カスタム装飾タグ

Wiki本文の Markdown 内で使える、独自の装飾用インラインタグの対応表。
`lib/content/markdown/markdown.ts` の変換パイプラインは `rehype-raw` + `remark-rehype({ allowDangerousHtml: true })` により
生 HTML タグをそのまま通すため、下記タグは **スタイルを追加するだけ** で有効化できる(パイプライン改造は不要)。

## 対応表

| タグ | 効果 | Tailwind 実装 |
|---|---|---|
| `<underline>テキスト</underline>` | 下線を引く | `underline` |
| `<red>テキスト</red>` | 文字色を赤にする | `text-[#dc2626]` |

背景のハイライトは独自タグを使わず、HTML 標準の `<mark>テキスト</mark>` を使う(スタイル指定なし)。

## 組み合わせ(入れ子)

タグは HTML として入れ子にできるため、そのまま組み合わせ可能。

```markdown
<red><mark>重要</mark></red>
<underline><red>警告</red></underline>
```

## 失敗のチェック項目(タグではない独自ルール)

Markdown の標準にはない書き方。リストの項目を `[xx]` で始めると、赤い箱に ✕ が付いた「失敗」の項目になる。

```markdown
- [ ] まだ
- [x] 完了
- [xx] 失敗
```

| 書き方 | 画面での操作 |
|---|---|
| `- [ ]` / `- [x]` | クリックで切り替えられる(見た人のブラウザにだけ残る) |
| `- [xx]` | 操作できない。変えるには `.md` を直す |

- GitHub など他の場所では、`[xx]` という文字のまま表示される。

## YouTube の埋め込み(タグではない独自ルール)

Markdown の標準にはない書き方。**本文トップレベルの段落に YouTube の URL だけ**を書くと、サムネ画像付きの枠になり、クリックするとその場で再生できる。

```markdown
https://www.youtube.com/watch?v=dQw4w9WgXcQ
```

| 書き方 | 結果 |
|---|---|
| 段落に URL だけ(`https://…`、`<https://…>`、ラベルが URL そのものの `[youtube.com/watch?v=…](https://…)`) | 埋め込み |
| `[タイトル](URL)` のようにラベルを付けたリンク | 普通のリンク |
| リスト・表・引用の中、文中のリンク | 普通のリンク |
| チャンネル(`/@…`)・再生リストだけの URL | 普通のリンク(動画を指していないため) |

- 対応する URL: `youtube.com/watch?v=` / `youtu.be/` / `/shorts/` / `/embed/` / `/live/`。
- 開始位置: URL の `t=`(`1217` / `20m17s` / `1h2m3s`)と `start=` を引き継ぐ。
- `list=` が付いていても、動画 1 本だけを埋め込む。
- 動画の一覧や補足つきで貼りたい時は、リストか `[タイトル](URL)` で書く(埋め込みにならない)。
- JS が動かない時や、Cmd/Ctrl/Shift/中クリックの時は、YouTube へのふつうのリンクとして動く。

## 実装ステータス

実装済み。スタイルは `.web/components/article/articleStyles.ts` に定義。
失敗のチェック項目は、検出が `.web/lib/content/markdown/markdown.ts` の `remarkFailedTaskList`、見た目が `articleStyles.ts` の `taskList`。
YouTube の埋め込みは、検出が `.web/lib/content/markdown/markdown.ts` の `remarkYoutubeEmbeds`、クリックで再生する処理が `.web/components/article/enhancers/YoutubeEmbeds.tsx`。
