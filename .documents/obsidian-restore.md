# Obsidian 対応を元に戻す手順

Issue #37 で、Obsidian 向けの自動生成物(索引ブロック・親フォルダ README・自動 title・`.obsidian/`)を削除した。
再び Obsidian を使う時は、下のどちらかで戻せる。

## 方法 A: 削除コミットを revert する(元の状態にそのまま戻る)

`git log -- .obsidian wiki .github/workflows/gen-index.yml` で削除コミットを探し、戻したいものだけ `git revert` する。

- `.obsidian/` だけ戻す: 削除したコミットを revert(設定・プラグインが戻る)
- 全部戻す: 削除前の状態は tag `obsidian-snapshot` にある。`git diff obsidian-snapshot -- wiki .obsidian` で差分を確認できる

## 方法 B: 生成し直す(md の自動生成物だけ戻る)

`.scripts/gen_index.py` は残してある。リポジトリのルートで実行する。

```bash
python3 .scripts/gen_index.py --titles --containers --write
```

- 索引ブロック・親フォルダ README・`title: … # gen_index` が作り直される
- 手書き部分は触られない(書き換えるのは `index:start〜end` の間だけ)
- 生成される README の H1 は、フォルダ名から自動で付く

## 自動実行(CI)も戻す場合

`.github/workflows/gen-index.yml` の `push:` のコメントアウトを外す。

## Obsidian 側の設定

`.obsidian/` は方法 A か、`git checkout obsidian-snapshot -- .obsidian` で取り出せる。

## Web への影響

Web のグラフは、フォルダ構造(`.web/lib/content/notes/build.ts`)から親子の線を作るので、md の索引ブロックが無くても動く。
索引ブロックを戻しても、Web 側で線が二重に増えることはない(本文リンクと同じ組は足さない)。
被リンク(「このページにリンクしているページ」)には、索引ブロックのリンクも含まれるようになる。
