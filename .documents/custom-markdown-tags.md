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

## 実装ステータス

実装済み。スタイルは `.web/components/article/articleStyles.ts` に定義。
