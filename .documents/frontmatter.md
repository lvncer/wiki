# frontmatter

記事の先頭に `---` で囲んで書くと、検索エンジン向けの出力を変えられる。どちらも省略してよい。

```markdown
---
description: 検索結果に出す説明文
noindex: true
---
```

| キー | 効果 | 省略したとき |
| --- | --- | --- |
| `description` | 検索結果の説明文にする(140 字で切る) | 本文の最初の段落、フォルダの子の一覧、見出しの順に自動で作る |
| `noindex` | `true` で検索結果に載せない。sitemap からも外す | 載せる |

- `noindex: true` のページでも、ページ内のリンクはたどらせる(`noindex, follow`)
- `noindex` は文字列の `"true"` では効かない。`true` と書く
- `README.md` を持たないフォルダは、自動生成のページなので frontmatter を書けない

実装の正はコード。`lib/content/notes/build.ts` の `frontmatterDescription` と `noindex`、`lib/seo/metadata.ts` の `pageMetadata`、`app/sitemap.ts` を見る。
