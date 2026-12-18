# 薄いページの棚卸し (2026-12-18 時点)

Issue #44 の P2 用の作業リスト。**使い捨て**なので、掃除が終わったら削除する(コードの事実の複製なので、残すと古くなる)。

文字数は、本文からコードブロックとタイトルを除いた数。`被リンク` は、他の記事の本文からのリンク数。`[ ]` は自分で `[x]` にしてチェックする。

## 件数

| 区分 | 件数 | 判断の目安 |
| --- | --- | --- |
| A. ほぼ空(30字未満) | 25 | 書く / 消す / `noindex` |
| B. 極薄(30〜99字) | 13 | 書く / 親記事に統合 |
| C. 薄い(100〜299字) | 22 | 加筆 / 統合 |
| D. フォルダの目次で本文が薄い | 44 | 概要文を足す / `noindex` |
| E. 自動生成のフォルダページ(README なし) | 81 | README を作る / まとめて `noindex` |
| F. チャットの貼り付け(書き出しが会話調) | 46 | 自分の言葉で書き直す |
| G. 口調が会話調(要目視) | 18 | 見て判断。誤検出もある |

優先順は A → B → F。F は文字数があるので「薄い」とは別物だけど、順位への足かせになりやすい。

## A. ほぼ空(30字未満) (25)

タイトルだけ、リンクだけ、画像やコードだけのページ。`コード` `画像` `表` が付くものは、説明文を足せば残せる。

### デザイン `design` (1)

- [ ] [fonts/README.md](../wiki/design/fonts/README.md) — 0字 · 被リンク0

### 情報 `information` (2)

- [ ] [ai-and-llm/claude-code/CHANGELOG-logs.md](../wiki/information/ai-and-llm/claude-code/CHANGELOG-logs.md) — 29字 · 被リンク0
- [ ] [ai-and-llm/local-llm/lm-studio.md](../wiki/information/ai-and-llm/local-llm/lm-studio.md) — 0字 · 被リンク0

### 教養 `liberal-arts` (15)

- [ ] [finance/stocks/README.md](../wiki/liberal-arts/finance/stocks/README.md) — 0字 · 被リンク0
- [ ] [game/game-knowhow/Masahiro-Sakurai-on-Creating-Games/A.md](../wiki/liberal-arts/game/game-knowhow/Masahiro-Sakurai-on-Creating-Games/A.md) — 0字 · 被リンク1
- [ ] [game/game-knowhow/origin-history/idol-master.md](../wiki/liberal-arts/game/game-knowhow/origin-history/idol-master.md) — 0字 · 被リンク0
- [ ] [game/game-list/genre.md](../wiki/liberal-arts/game/game-list/genre.md) — 0字 · 被リンク0 · コード
- [ ] [game/game-strategy/darksoul-2/all-weapons.md](../wiki/liberal-arts/game/game-strategy/darksoul-2/all-weapons.md) — 0字 · 被リンク0
- [ ] [game/game-strategy/eldenring/MAP.md](../wiki/liberal-arts/game/game-strategy/eldenring/MAP.md) — 17字 · 被リンク0 · コード
- [ ] [game/game-strategy/eldenring/chart/collection-of-valuables.md](../wiki/liberal-arts/game/game-strategy/eldenring/chart/collection-of-valuables.md) — 6字 · 被リンク0 · コード
- [ ] [game/game-strategy/escape-from-tarkov/quests/09_Ref.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/quests/09_Ref.md) — 0字 · 被リンク1
- [ ] [game/game-strategy/escape-from-tarkov/quests/10_Lightkeeper.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/quests/10_Lightkeeper.md) — 0字 · 被リンク1
- [ ] [game/game-strategy/escape-from-tarkov/quests/11_BTRDriver.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/quests/11_BTRDriver.md) — 0字 · 被リンク1
- [ ] [game/game-strategy/escape-from-tarkov/story-chapters/03_The-Ticket.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/story-chapters/03_The-Ticket.md) — 25字 · 被リンク1
- [ ] [game/game-strategy/escape-from-tarkov/story-chapters/04_Batya.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/story-chapters/04_Batya.md) — 25字 · 被リンク1
- [ ] [game/game-strategy/escape-from-tarkov/story-chapters/07_Boreas.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/story-chapters/07_Boreas.md) — 25字 · 被リンク1
- [ ] [game/game-strategy/escape-from-tarkov/story-chapters/10_They-Are-Already-Here.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/story-chapters/10_They-Are-Already-Here.md) — 25字 · 被リンク1
- [ ] [game/game-strategy/vampire-survivors/changelog/v1-17.md](../wiki/liberal-arts/game/game-strategy/vampire-survivors/changelog/v1-17.md) — 0字 · 被リンク0

### 開発 `software-engineering` (6)

- [ ] [architecture/mermaid/gantt-chart.md](../wiki/software-engineering/architecture/mermaid/gantt-chart.md) — 0字 · 被リンク0 · コード
- [ ] [foundations/development-principles/SOST.md](../wiki/software-engineering/foundations/development-principles/SOST.md) — 0字 · 被リンク0
- [ ] [programming-lang/js-and-ts/libraries/electron/whats-this.md](../wiki/software-engineering/programming-lang/js-and-ts/libraries/electron/whats-this.md) — 0字 · 被リンク0
- [ ] [programming-lang/js-and-ts/nextjs/README.md](../wiki/software-engineering/programming-lang/js-and-ts/nextjs/README.md) — 0字 · 被リンク0
- [ ] [programming-lang/js-and-ts/typescript/README.md](../wiki/software-engineering/programming-lang/js-and-ts/typescript/README.md) — 0字 · 被リンク0
- [ ] [programming-lang/rust/hello-world.md](../wiki/software-engineering/programming-lang/rust/hello-world.md) — 0字 · 被リンク0 · コード

### ツール `tools` (1)

- [ ] [development-environment/nvim/plugins.md](../wiki/tools/development-environment/nvim/plugins.md) — 7字 · 被リンク0

## B. 極薄(30〜99字) (13)

ひとこと程度。親の記事へ統合できないか、被リンクを見て決める。

### 計算機 `computer-science` (1)

- [ ] [computer-graphics/modeling/blender/complete-beginners-guide/README.md](../wiki/computer-science/computer-graphics/modeling/blender/complete-beginners-guide/README.md) — 76字 · 被リンク0

### 情報 `information` (1)

- [ ] [data/database/transaction-now.md](../wiki/information/data/database/transaction-now.md) — 85字 · 被リンク1 · コード

### 教養 `liberal-arts` (6)

- [ ] [game/game-strategy/darksoul-1/CHART.md](../wiki/liberal-arts/game/game-strategy/darksoul-1/CHART.md) — 48字 · 被リンク0 · コード
- [ ] [game/game-strategy/escape-from-tarkov/PRESTIGE.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/PRESTIGE.md) — 50字 · 被リンク0
- [ ] [game/game-strategy/escape-from-tarkov/story-chapters/08_The-Labyrinth.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/story-chapters/08_The-Labyrinth.md) — 33字 · 被リンク1
- [ ] [game/game-strategy/monster-hunter-rise/equipments/lance.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-rise/equipments/lance.md) — 48字 · 被リンク0
- [ ] [game/game-strategy/monster-hunter-world/world/Tempered-Elder-Dragon-tracks.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/world/Tempered-Elder-Dragon-tracks.md) — 53字 · 被リンク0
- [ ] [game/game-strategy/monster-hunter-world/world/monsters/A-leshen.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/world/monsters/A-leshen.md) — 99字 · 被リンク0

### 理学 `science` (1)

- [ ] [math/trigonometric-func/余弦定理.md](../wiki/science/math/trigonometric-func/%E4%BD%99%E5%BC%A6%E5%AE%9A%E7%90%86.md) — 65字 · 被リンク0

### 開発 `software-engineering` (3)

- [ ] [infra/aws/README.md](../wiki/software-engineering/infra/aws/README.md) — 65字 · 被リンク0
- [ ] [programming-lang/js-and-ts/tailwindcss/README.md](../wiki/software-engineering/programming-lang/js-and-ts/tailwindcss/README.md) — 99字 · 被リンク0
- [ ] [workflow/git/subtree.md](../wiki/software-engineering/workflow/git/subtree.md) — 68字 · 被リンク0 · コード

### ツール `tools` (1)

- [ ] [hardware/gadget/README.md](../wiki/tools/hardware/gadget/README.md) — 34字 · 被リンク0

## C. 薄い(100〜299字) (22)

最低限の説明はある。加筆するか、関連記事に統合する。

### 情報 `information` (2)

- [ ] [ai-and-llm/llm/nanochat.md](../wiki/information/ai-and-llm/llm/nanochat.md) — 190字 · 被リンク0
- [ ] [data/database/setup-mysql-windows.md](../wiki/information/data/database/setup-mysql-windows.md) — 271字 · 被リンク1 · コード

### 教養 `liberal-arts` (11)

- [ ] [game/game-strategy/darksoul-1/OP-GEAR.md](../wiki/liberal-arts/game/game-strategy/darksoul-1/OP-GEAR.md) — 258字 · 被リンク0
- [ ] [game/game-strategy/escape-from-tarkov/ENDINGS.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/ENDINGS.md) — 202字 · 被リンク0 · 表
- [ ] [game/game-strategy/monster-hunter-rise/controls/menu.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-rise/controls/menu.md) — 172字 · 被リンク0 · 表
- [ ] [game/game-strategy/monster-hunter-rise/otomo.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-rise/otomo.md) — 155字 · 被リンク0
- [ ] [game/game-strategy/monster-hunter-wilds/controls/Ascendance-general.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-wilds/controls/Ascendance-general.md) — 128字 · 被リンク0
- [ ] [game/game-strategy/monster-hunter-wilds/skills.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-wilds/skills.md) — 110字 · 被リンク0
- [ ] [game/game-strategy/monster-hunter-world/Iceborne/equip/after-clear.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/Iceborne/equip/after-clear.md) — 213字 · 被リンク0 · 表
- [ ] [game/game-strategy/monster-hunter-world/world/equip/draken.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/world/equip/draken.md) — 213字 · 被リンク0 · 表
- [ ] [game/game-strategy/monster-hunter-world/world/equip/veteran.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/world/equip/veteran.md) — 193字 · 被リンク0 · 表
- [ ] [news/news-source/humans.md](../wiki/liberal-arts/news/news-source/humans.md) — 296字 · 被リンク0
- [ ] [workout/arm.md](../wiki/liberal-arts/workout/arm.md) — 170字 · 被リンク1

### 理学 `science` (1)

- [ ] [math/trigonometric-func/加法定理.md](../wiki/science/math/trigonometric-func/%E5%8A%A0%E6%B3%95%E5%AE%9A%E7%90%86.md) — 214字 · 被リンク0

### 開発 `software-engineering` (7)

- [ ] [architecture/api/rest-vs-graphql.md](../wiki/software-engineering/architecture/api/rest-vs-graphql.md) — 247字 · 被リンク0 · 表 · コード
- [ ] [architecture/architecture/3-tier-architecture.md](../wiki/software-engineering/architecture/architecture/3-tier-architecture.md) — 169字 · 被リンク0 · 表 · コード · 画像
- [ ] [infra/kubernetes/sample/README.md](../wiki/software-engineering/infra/kubernetes/sample/README.md) — 105字 · 被リンク0 · コード
- [ ] [programming-lang/java/README.md](../wiki/software-engineering/programming-lang/java/README.md) — 128字 · 被リンク0 · コード
- [ ] [programming-lang/js-and-ts/react/jsx-syntaxes.md](../wiki/software-engineering/programming-lang/js-and-ts/react/jsx-syntaxes.md) — 119字 · 被リンク0 · コード
- [ ] [programming-lang/rust/hello-cargo.md](../wiki/software-engineering/programming-lang/rust/hello-cargo.md) — 293字 · 被リンク0 · 表 · コード
- [ ] [workflow/git/gitignore-only-you.md](../wiki/software-engineering/workflow/git/gitignore-only-you.md) — 262字 · 被リンク0

### ツール `tools` (1)

- [ ] [operation/setup/mute-app-on-customkey.md](../wiki/tools/operation/setup/mute-app-on-customkey.md) — 135字 · 被リンク0 · コード

## D. フォルダの目次で本文が薄い (44)

子の一覧は画面側で出るので、本文が短くても役には立つ。概要文を 1〜2 行足せば足りる。

### 経営 `business-administration` (1)

- [ ] [project-management/README.md](../wiki/business-administration/project-management/README.md) — 65字 · 被リンク0

### 計算機 `computer-science` (2)

- [ ] [computer-science/README.md](../wiki/computer-science/computer-science/README.md) — 59字 · 被リンク0
- [ ] [computer-science/toolchain/README.md](../wiki/computer-science/computer-science/toolchain/README.md) — 73字 · 被リンク0

### デザイン `design` (4)

- [ ] [design/README.md](../wiki/design/design/README.md) — 62字 · 被リンク0
- [ ] [figma/README.md](../wiki/design/figma/README.md) — 88字 · 被リンク0
- [ ] [pixel-art/README.md](../wiki/design/pixel-art/README.md) — 0字 · 被リンク0
- [ ] [presentation/README.md](../wiki/design/presentation/README.md) — 60字 · 被リンク0

### 情報 `information` (9)

- [ ] [ai-and-llm/claude-code/README.md](../wiki/information/ai-and-llm/claude-code/README.md) — 88字 · 被リンク0
- [ ] [ai-and-llm/llm/README.md](../wiki/information/ai-and-llm/llm/README.md) — 77字 · 被リンク0
- [ ] [ai-and-llm/mcp/README.md](../wiki/information/ai-and-llm/mcp/README.md) — 95字 · 被リンク0
- [ ] [ai-and-llm/mcp/servers/README.md](../wiki/information/ai-and-llm/mcp/servers/README.md) — 144字 · 被リンク0 · 表
- [ ] [ai-and-llm/ml/README.md](../wiki/information/ai-and-llm/ml/README.md) — 35字 · 被リンク0
- [ ] [ai-and-llm/ml/3b1b/README.md](../wiki/information/ai-and-llm/ml/3b1b/README.md) — 100字 · 被リンク0 · 表
- [ ] [data/database/README.md](../wiki/information/data/database/README.md) — 143字 · 被リンク0
- [ ] [data/orm/README.md](../wiki/information/data/orm/README.md) — 210字 · 被リンク0
- [ ] [data/sql/README.md](../wiki/information/data/sql/README.md) — 76字 · 被リンク0

### 教養 `liberal-arts` (15)

- [ ] [events/README.md](../wiki/liberal-arts/events/README.md) — 0字 · 被リンク0
- [ ] [game/game-knowhow/README.md](../wiki/liberal-arts/game/game-knowhow/README.md) — 54字 · 被リンク0
- [ ] [game/game-making/README.md](../wiki/liberal-arts/game/game-making/README.md) — 75字 · 被リンク0
- [ ] [game/game-making/godot/README.md](../wiki/liberal-arts/game/game-making/godot/README.md) — 75字 · 被リンク0
- [ ] [game/game-making/unreal/README.md](../wiki/liberal-arts/game/game-making/unreal/README.md) — 62字 · 被リンク0
- [ ] [game/game-strategy/eldenring/README.md](../wiki/liberal-arts/game/game-strategy/eldenring/README.md) — 229字 · 被リンク0 · 表
- [ ] [game/game-strategy/escape-from-tarkov/README.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/README.md) — 36字 · 被リンク0
- [ ] [game/game-strategy/escape-from-tarkov/hideout/README.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/hideout/README.md) — 69字 · 被リンク0 · 画像
- [ ] [game/game-strategy/monster-hunter-rise/README.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-rise/README.md) — 82字 · 被リンク0
- [ ] [game/game-strategy/monster-hunter-wilds/README.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-wilds/README.md) — 0字 · 被リンク0
- [ ] [game/game-strategy/monster-hunter-world/Iceborne/README.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/Iceborne/README.md) — 189字 · 被リンク0
- [ ] [game/game-strategy/monster-hunter-world/world/README.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/world/README.md) — 146字 · 被リンク0
- [ ] [game/game-strategy/vampire-survivors/README.md](../wiki/liberal-arts/game/game-strategy/vampire-survivors/README.md) — 263字 · 被リンク0
- [ ] [military/README.md](../wiki/liberal-arts/military/README.md) — 51字 · 被リンク0
- [ ] [news/README.md](../wiki/liberal-arts/news/README.md) — 0字 · 被リンク0

### 開発 `software-engineering` (11)

- [ ] [foundations/development-principles/README.md](../wiki/software-engineering/foundations/development-principles/README.md) — 61字 · 被リンク0
- [ ] [infra/docker/README.md](../wiki/software-engineering/infra/docker/README.md) — 85字 · 被リンク0
- [ ] [infra/iac/README.md](../wiki/software-engineering/infra/iac/README.md) — 86字 · 被リンク0
- [ ] [infra/kubernetes/README.md](../wiki/software-engineering/infra/kubernetes/README.md) — 245字 · 被リンク0 · 表 · 画像
- [ ] [infra/monitoring/README.md](../wiki/software-engineering/infra/monitoring/README.md) — 79字 · 被リンク0
- [ ] [programming-lang/js-and-ts/react/README.md](../wiki/software-engineering/programming-lang/js-and-ts/react/README.md) — 95字 · 被リンク0
- [ ] [programming-lang/php/README.md](../wiki/software-engineering/programming-lang/php/README.md) — 0字 · 被リンク0
- [ ] [programming-lang/ruby/rails/README.md](../wiki/software-engineering/programming-lang/ruby/rails/README.md) — 78字 · 被リンク0
- [ ] [programming-lang/rust/README.md](../wiki/software-engineering/programming-lang/rust/README.md) — 73字 · 被リンク0
- [ ] [quality/debug/README.md](../wiki/software-engineering/quality/debug/README.md) — 53字 · 被リンク0
- [ ] [workflow/git/README.md](../wiki/software-engineering/workflow/git/README.md) — 44字 · 被リンク0

### ツール `tools` (2)

- [ ] [development-environment/nvim/README.md](../wiki/tools/development-environment/nvim/README.md) — 112字 · 被リンク0
- [ ] [operation/setup/README.md](../wiki/tools/operation/setup/README.md) — 20字 · 被リンク0

## E. 自動生成のフォルダページ (81)

README.md が無いフォルダで、サイトが目次だけのページを作っている。本文は無い。README を作るか、まとめて `noindex` にする。

<details><summary>経営 `business-administration` (2)</summary>

- [ ] `business-administration/` — 子4件
- [ ] `corporate-strategy/` — 子1件

</details>

<details><summary>計算機 `computer-science` (4)</summary>

- [ ] `computer-science/` — 子3件
- [ ] `computer-graphics/` — 子2件
- [ ] `computer-graphics/modeling/` — 子1件
- [ ] `computer-graphics/modeling/blender/` — 子1件

</details>

<details><summary>デザイン `design` (2)</summary>

- [ ] `design/` — 子6件
- [ ] `pixel-art/pixelorama/` — 子2件

</details>

<details><summary>人文 `humanities` (1)</summary>

- [ ] `humanities/` — 子1件

</details>

<details><summary>情報 `information` (8)</summary>

- [ ] `information/` — 子2件
- [ ] `ai-and-llm/` — 子8件
- [ ] `ai-and-llm/ai-agents/` — 子2件
- [ ] `ai-and-llm/ai-positions/` — 子1件
- [ ] `ai-and-llm/humanoid-robots/` — 子1件
- [ ] `ai-and-llm/local-llm/` — 子4件
- [ ] `ai-and-llm/mcp/servers/next-devtools-mcp/` — 子2件
- [ ] `data/` — 子3件

</details>

<details><summary>教養 `liberal-arts` (29)</summary>

- [ ] `liberal-arts/` — 子10件
- [ ] `exams/` — 子2件
- [ ] `finance/` — 子2件
- [ ] `game/` — 子5件
- [ ] `game/game-knowhow/origin-history/` — 子6件
- [ ] `game/game-list/publisher-and-games/` — 子3件
- [ ] `game/game-making/Unity/` — 子1件
- [ ] `game/game-making/unreal/practice/` — 子2件
- [ ] `game/game-review/reviews/` — 子2件
- [ ] `game/game-strategy/` — 子9件
- [ ] `game/game-strategy/darksoul-1/` — 子4件
- [ ] `game/game-strategy/darksoul-2/` — 子6件
- [ ] `game/game-strategy/eldenring/chart/` — 子2件
- [ ] `game/game-strategy/escape-from-tarkov/items/` — 子1件
- [ ] `game/game-strategy/escape-from-tarkov/quests/quest/` — 子1件
- [ ] `game/game-strategy/escape-from-tarkov/story-chapters/references/` — 子1件
- [ ] `game/game-strategy/ff7-remake/` — 子1件
- [ ] `game/game-strategy/monster-hunter-rise/controls/` — 子3件
- [ ] `game/game-strategy/monster-hunter-rise/equipments/` — 子2件
- [ ] `game/game-strategy/monster-hunter-wilds/controls/` — 子2件
- [ ] `game/game-strategy/monster-hunter-world/` — 子4件
- [ ] `game/game-strategy/monster-hunter-world/Iceborne/equip/` — 子3件
- [ ] `game/game-strategy/monster-hunter-world/controls/` — 子1件
- [ ] `game/game-strategy/monster-hunter-world/world/equip/` — 子3件
- [ ] `game/game-strategy/monster-hunter-world/world/monsters/` — 子3件
- [ ] `game/game-strategy/vampire-survivors/changelog/` — 子1件
- [ ] `news/news-log/` — 子2件
- [ ] `news/news-log/moozaru/` — 子3件
- [ ] `news/news-log/shakaibubucho/` — 子2件

</details>

<details><summary>理学 `science` (3)</summary>

- [ ] `science/` — 子2件
- [ ] `math/latex/` — 子1件
- [ ] `math/vector/` — 子1件

</details>

<details><summary>開発 `software-engineering` (27)</summary>

- [ ] `software-engineering/` — 子7件
- [ ] `architecture/` — 子4件
- [ ] `architecture/api/` — 子2件
- [ ] `architecture/mermaid/` — 子1件
- [ ] `foundations/` — 子3件
- [ ] `foundations/development-philosophy/` — 子1件
- [ ] `foundations/programming/` — 子3件
- [ ] `frameworks/` — 子2件
- [ ] `frameworks/best-tech-stacks/` — 子1件
- [ ] `frameworks/web-saas/` — 子3件
- [ ] `infra/` — 子7件
- [ ] `infra/deploy/` — 子1件
- [ ] `infra/docker/docs/` — 子1件
- [ ] `infra/kubernetes/docs/` — 子4件
- [ ] `programming-lang/js-and-ts/` — 子7件
- [ ] `programming-lang/js-and-ts/javascript/` — 子2件
- [ ] `programming-lang/js-and-ts/libraries/electron/` — 子2件
- [ ] `programming-lang/js-and-ts/react-native/` — 子1件
- [ ] `programming-lang/python/` — 子2件
- [ ] `programming-lang/ruby/` — 子1件
- [ ] `quality/` — 子3件
- [ ] `quality/software-test/` — 子1件
- [ ] `quality/usertest/` — 子1件
- [ ] `workflow/` — 子3件
- [ ] `workflow/git/actions/` — 子1件
- [ ] `workflow/version-control/` — 子1件
- [ ] `workflow/workflows/` — 子1件

</details>

<details><summary>ツール `tools` (5)</summary>

- [ ] `tools/` — 子3件
- [ ] `development-environment/` — 子2件
- [ ] `hardware/` — 子2件
- [ ] `operation/` — 子3件
- [ ] `operation/unixporn/` — 子1件

</details>

## F. チャットの貼り付け(書き出しが会話調) (46)

「おっ、」「いい質問だね」「結論から言うね」などで始まる。内容は有用なものが多い。自分の言葉に直して、体験や結論を足すと一次情報になる。

### 経営 `business-administration` (1)

- [ ] [project-management/as-brass-band.md](../wiki/business-administration/project-management/as-brass-band.md) — 1287字 · 被リンク0 · チャット調

### 計算機 `computer-science` (1)

- [ ] [computer-science/compiler-history.md](../wiki/computer-science/computer-science/compiler-history.md) — 1255字 · 被リンク0 · チャット調

### デザイン `design` (2)

- [ ] [figma/share-file.md](../wiki/design/figma/share-file.md) — 1665字 · 被リンク0 · 表 · コード · チャット調
- [ ] [pixel-art/pixelorama/how-to-use.md](../wiki/design/pixel-art/pixelorama/how-to-use.md) — 2986字 · 被リンク0 · 表 · コード · チャット調

### 人文 `humanities` (3)

- [ ] [english/README.md](../wiki/humanities/english/README.md) — 1211字 · 被リンク0 · 表 · コード · チャット調
- [ ] [english/grammar/README.md](../wiki/humanities/english/grammar/README.md) — 1728字 · 被リンク0 · 表 · コード · チャット調
- [ ] [english/words/README.md](../wiki/humanities/english/words/README.md) — 1858字 · 被リンク0 · 表 · チャット調

### 情報 `information` (11)

- [ ] [ai-and-llm/ai-positions/karpathy.md](../wiki/information/ai-and-llm/ai-positions/karpathy.md) — 2101字 · 被リンク0 · チャット調
- [ ] [ai-and-llm/humanoid-robots/20260204_makers.md](../wiki/information/ai-and-llm/humanoid-robots/20260204_makers.md) — 1516字 · 被リンク0 · 表 · チャット調
- [ ] [ai-and-llm/llm/history.md](../wiki/information/ai-and-llm/llm/history.md) — 1593字 · 被リンク0 · チャット調
- [ ] [ai-and-llm/llm/procedure.md](../wiki/information/ai-and-llm/llm/procedure.md) — 1538字 · 被リンク0 · チャット調
- [ ] [ai-and-llm/local-llm/image-gen.md](../wiki/information/ai-and-llm/local-llm/image-gen.md) — 9448字 · 被リンク0 · 表 · コード · チャット調
- [ ] [ai-and-llm/local-llm/local-llms.md](../wiki/information/ai-and-llm/local-llm/local-llms.md) — 1166字 · 被リンク0 · チャット調
- [ ] [ai-and-llm/local-llm/why-useup-memory.md](../wiki/information/ai-and-llm/local-llm/why-useup-memory.md) — 897字 · 被リンク0 · 表 · コード · チャット調
- [ ] [ai-and-llm/mcp/servers/figma.md](../wiki/information/ai-and-llm/mcp/servers/figma.md) — 2872字 · 被リンク0 · 表 · コード · チャット調
- [ ] [ai-and-llm/mcp/servers/usefull.md](../wiki/information/ai-and-llm/mcp/servers/usefull.md) — 5073字 · 被リンク0 · コード · チャット調
- [ ] [data/database/reverse-engineered-design-of-existing-services.md](../wiki/information/data/database/reverse-engineered-design-of-existing-services.md) — 2077字 · 被リンク0 · 表 · コード · チャット調
- [ ] [data/orm/orm-obsolete-in-ai.md](../wiki/information/data/orm/orm-obsolete-in-ai.md) — 1098字 · 被リンク0 · チャット調

### 教養 `liberal-arts` (7)

- [ ] [exams/conflict-between-means-ends.md](../wiki/liberal-arts/exams/conflict-between-means-ends.md) — 2424字 · 被リンク0 · チャット調
- [ ] [finance/tax/README.md](../wiki/liberal-arts/finance/tax/README.md) — 2908字 · 被リンク0 · 表 · コード · チャット調
- [ ] [game/game-knowhow/fps-history.md](../wiki/liberal-arts/game/game-knowhow/fps-history.md) — 1405字 · 被リンク0 · 表 · コード · チャット調
- [ ] [game/game-knowhow/ui.md](../wiki/liberal-arts/game/game-knowhow/ui.md) — 2849字 · 被リンク0 · 表 · コード · チャット調
- [ ] [game/game-making/unreal/practice/02_thirdhackslash/README.md](../wiki/liberal-arts/game/game-making/unreal/practice/02_thirdhackslash/README.md) — 2368字 · 被リンク0 · 表 · コード · チャット調
- [ ] [game/game-making/unreal/practice/02_thirdhackslash/m1.md](../wiki/liberal-arts/game/game-making/unreal/practice/02_thirdhackslash/m1.md) — 40049字 · 被リンク0 · 表 · コード · チャット調
- [ ] [military/equipment.md](../wiki/liberal-arts/military/equipment.md) — 2439字 · 被リンク0 · チャット調

### 開発 `software-engineering` (15)

- [ ] [architecture/architecture/understand-new-codebase.md](../wiki/software-engineering/architecture/architecture/understand-new-codebase.md) — 1373字 · 被リンク0 · コード · チャット調
- [ ] [frameworks/best-tech-stacks/2026.md](../wiki/software-engineering/frameworks/best-tech-stacks/2026.md) — 10503字 · 被リンク0 · 表 · チャット調
- [ ] [frameworks/web-saas/r.jina.ai.md](../wiki/software-engineering/frameworks/web-saas/r.jina.ai.md) — 1268字 · 被リンク0 · コード · チャット調
- [ ] [infra/kubernetes/docs/howtosetupflask.md](../wiki/software-engineering/infra/kubernetes/docs/howtosetupflask.md) — 675字 · 被リンク0 · コード · チャット調
- [ ] [infra/network/self-signed-certificate.md](../wiki/software-engineering/infra/network/self-signed-certificate.md) — 782字 · 被リンク0 · 表 · コード · チャット調
- [ ] [programming-lang/js-and-ts/javascript/promise.md](../wiki/software-engineering/programming-lang/js-and-ts/javascript/promise.md) — 671字 · 被リンク0 · 表 · コード · チャット調
- [ ] [programming-lang/js-and-ts/libraries/electron/localstrage-vs-indexeddb-with-sync-web-and-electron.md](../wiki/software-engineering/programming-lang/js-and-ts/libraries/electron/localstrage-vs-indexeddb-with-sync-web-and-electron.md) — 1165字 · 被リンク0 · 表 · コード · チャット調
- [ ] [programming-lang/js-and-ts/libraries/file-include-biome-vs-liststaged.md](../wiki/software-engineering/programming-lang/js-and-ts/libraries/file-include-biome-vs-liststaged.md) — 712字 · 被リンク0 · コード · チャット調
- [ ] [programming-lang/js-and-ts/react/why-not-useeffect.md](../wiki/software-engineering/programming-lang/js-and-ts/react/why-not-useeffect.md) — 2672字 · 被リンク0 · コード · チャット調
- [ ] [programming-lang/ruby/rails/hotwire.md](../wiki/software-engineering/programming-lang/ruby/rails/hotwire.md) — 4324字 · 被リンク0 · 表 · チャット調
- [ ] [quality/debug/usb-debug.md](../wiki/software-engineering/quality/debug/usb-debug.md) — 813字 · 被リンク0 · チャット調
- [ ] [workflow/git/dependabot.md](../wiki/software-engineering/workflow/git/dependabot.md) — 1415字 · 被リンク0 · 表 · コード · チャット調
- [ ] [workflow/git/empty-commit.md](../wiki/software-engineering/workflow/git/empty-commit.md) — 668字 · 被リンク0 · コード · チャット調
- [ ] [workflow/git/fork-vs-clone.md](../wiki/software-engineering/workflow/git/fork-vs-clone.md) — 627字 · 被リンク0 · 表 · コード · チャット調
- [ ] [workflow/git/upstream-base.md](../wiki/software-engineering/workflow/git/upstream-base.md) — 430字 · 被リンク0 · コード · チャット調

### ツール `tools` (6)

- [ ] [development-environment/nvim/cursor-to-nvim.md](../wiki/tools/development-environment/nvim/cursor-to-nvim.md) — 12066字 · 被リンク0 · 表 · コード · チャット調
- [ ] [development-environment/nvim/diff.md](../wiki/tools/development-environment/nvim/diff.md) — 4448字 · 被リンク0 · 表 · コード · チャット調
- [ ] [operation/setup/ch-search-interminal.md](../wiki/tools/operation/setup/ch-search-interminal.md) — 891字 · 被リンク0 · コード · チャット調
- [ ] [operation/setup/colima.md](../wiki/tools/operation/setup/colima.md) — 1471字 · 被リンク0 · 表 · コード · チャット調
- [ ] [operation/setup/edit_python_env.md](../wiki/tools/operation/setup/edit_python_env.md) — 542字 · 被リンク0 · コード · チャット調
- [ ] [operation/setup/work-start.md](../wiki/tools/operation/setup/work-start.md) — 874字 · 被リンク0 · コード · チャット調

## G. 口調が会話調(要目視) (18)

文末の口調だけで拾ったので、誤検出が約半分ある。開いて見て、F と同じ扱いにするか判断する。

### 経営 `business-administration` (2)

- [ ] [organizational-behavior/leadership-and-psychological-safety.md](../wiki/business-administration/organizational-behavior/leadership-and-psychological-safety.md) — 818字 · 被リンク0 · 表 · コード · チャット調
- [ ] [project-management/presentation-framework.md](../wiki/business-administration/project-management/presentation-framework.md) — 2177字 · 被リンク0 · チャット調

### デザイン `design` (3)

- [ ] [pixel-art/png-into-pixelorama.md](../wiki/design/pixel-art/png-into-pixelorama.md) — 367字 · 被リンク0 · 表 · チャット調
- [ ] [pixel-art/steam-version.md](../wiki/design/pixel-art/steam-version.md) — 739字 · 被リンク0 · 表 · チャット調
- [ ] [pixel-art/use-in-godot.md](../wiki/design/pixel-art/use-in-godot.md) — 715字 · 被リンク0 · 表 · チャット調

### 情報 `information` (3)

- [ ] [ai-and-llm/ml/relate-ml-llm.md](../wiki/information/ai-and-llm/ml/relate-ml-llm.md) — 861字 · 被リンク0 · 表 · コード · チャット調
- [ ] [data/orm/dto.md](../wiki/information/data/orm/dto.md) — 420字 · 被リンク0 · 表 · コード · チャット調
- [ ] [data/orm/orm-migration.md](../wiki/information/data/orm/orm-migration.md) — 1807字 · 被リンク0 · コード · チャット調

### 教養 `liberal-arts` (1)

- [ ] [game/game-making/unreal/practice/01-valorant-shooting-range.md](../wiki/liberal-arts/game/game-making/unreal/practice/01-valorant-shooting-range.md) — 12570字 · 被リンク0 · 表 · コード · チャット調

### 理学 `science` (2)

- [ ] [universe/README.md](../wiki/science/universe/README.md) — 759字 · 被リンク0 · チャット調
- [ ] [universe/Artemis-II.md](../wiki/science/universe/Artemis-II.md) — 675字 · 被リンク0 · チャット調

### 開発 `software-engineering` (7)

- [ ] [architecture/api/graphql-on-nextjs.md](../wiki/software-engineering/architecture/api/graphql-on-nextjs.md) — 420字 · 被リンク0 · 表 · コード · チャット調
- [ ] [architecture/architecture/split-front-to-back.md](../wiki/software-engineering/architecture/architecture/split-front-to-back.md) — 987字 · 被リンク0 · チャット調
- [ ] [foundations/development-philosophy/Three-Great-Virtues-of-a-Programmer.md](../wiki/software-engineering/foundations/development-philosophy/Three-Great-Virtues-of-a-Programmer.md) — 1602字 · 被リンク0 · 表 · コード · チャット調
- [ ] [foundations/programming/paradigm.md](../wiki/software-engineering/foundations/programming/paradigm.md) — 368字 · 被リンク0 · 表 · コード · チャット調
- [ ] [programming-lang/go/basic-concept.md](../wiki/software-engineering/programming-lang/go/basic-concept.md) — 315字 · 被リンク1 · コード · チャット調
- [ ] [programming-lang/go/why.md](../wiki/software-engineering/programming-lang/go/why.md) — 670字 · 被リンク0 · チャット調
- [ ] [quality/usertest/uiux-test.md](../wiki/software-engineering/quality/usertest/uiux-test.md) — 559字 · 被リンク0 · 表 · コード · チャット調

## 参考: 同じタイトルのページ

検索結果で区別がつかなくなる。H1 を変えて区別する。

- `STAT-ALLOCATE`
  - [ ] [game/game-strategy/darksoul-1/STAT-ALLOCATE.md](../wiki/liberal-arts/game/game-strategy/darksoul-1/STAT-ALLOCATE.md)
  - [ ] [game/game-strategy/darksoul-2/STAT-ALLOCATE.md](../wiki/liberal-arts/game/game-strategy/darksoul-2/STAT-ALLOCATE.md)
- `TODO`
  - [ ] [game/game-strategy/monster-hunter-world/Iceborne/TODO.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/Iceborne/TODO.md)
  - [ ] [game/game-strategy/monster-hunter-world/world/TODO.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/world/TODO.md)
- `クリア後装備`
  - [ ] [game/game-strategy/monster-hunter-world/Iceborne/equip/after-clear.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/Iceborne/equip/after-clear.md)
  - [ ] [game/game-strategy/monster-hunter-world/Iceborne/equip/VS-Alatreon.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/Iceborne/equip/VS-Alatreon.md)
- `ランス操作方法`
  - [ ] [game/game-strategy/monster-hunter-rise/controls/lance.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-rise/controls/lance.md)
  - [ ] [game/game-strategy/monster-hunter-wilds/controls/lance.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-wilds/controls/lance.md)
  - [ ] [game/game-strategy/monster-hunter-world/controls/lance.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/controls/lance.md)

## 参考: 本文に H1 が無い記事 (77)

今は非表示の H1 で補っている。`# タイトル` を書けば、見える形で直る。

<details><summary>経営 `business-administration` (9)</summary>

- [ ] [corporate-strategy/organizational-form.md](../wiki/business-administration/corporate-strategy/organizational-form.md)
- [ ] [organizational-behavior/leadership-and-psychological-safety.md](../wiki/business-administration/organizational-behavior/leadership-and-psychological-safety.md)
- [ ] [project-management/Brainstorming-Rules.md](../wiki/business-administration/project-management/Brainstorming-Rules.md)
- [ ] [project-management/agile-template.md](../wiki/business-administration/project-management/agile-template.md)
- [ ] [project-management/as-brass-band.md](../wiki/business-administration/project-management/as-brass-band.md)
- [ ] [project-management/golden-circle-theory.md](../wiki/business-administration/project-management/golden-circle-theory.md)
- [ ] [project-management/kj-method.md](../wiki/business-administration/project-management/kj-method.md)
- [ ] [project-management/presentation-framework.md](../wiki/business-administration/project-management/presentation-framework.md)
- [ ] [project-management/trust.md](../wiki/business-administration/project-management/trust.md)

</details>

<details><summary>計算機 `computer-science` (2)</summary>

- [ ] [computer-graphics/modeling-to-rendering.md](../wiki/computer-science/computer-graphics/modeling-to-rendering.md)
- [ ] [computer-science/toolchain/vite-plus-voidzero-more.md](../wiki/computer-science/computer-science/toolchain/vite-plus-voidzero-more.md)

</details>

<details><summary>デザイン `design` (4)</summary>

- [ ] [audio/AMP.md](../wiki/design/audio/AMP.md)
- [ ] [audio/bluetooth-codec..md](../wiki/design/audio/bluetooth-codec..md)
- [ ] [figma/share-file.md](../wiki/design/figma/share-file.md)
- [ ] [presentation/to-skill.md](../wiki/design/presentation/to-skill.md)

</details>

<details><summary>情報 `information` (9)</summary>

- [ ] [ai-and-llm/ai-agents/pr-review.md](../wiki/information/ai-and-llm/ai-agents/pr-review.md)
- [ ] [ai-and-llm/ai-positions/karpathy.md](../wiki/information/ai-and-llm/ai-positions/karpathy.md)
- [ ] [ai-and-llm/local-llm/lm-studio.md](../wiki/information/ai-and-llm/local-llm/lm-studio.md)
- [ ] [ai-and-llm/local-llm/why-useup-memory.md](../wiki/information/ai-and-llm/local-llm/why-useup-memory.md)
- [ ] [ai-and-llm/mcp/servers/figma.md](../wiki/information/ai-and-llm/mcp/servers/figma.md)
- [ ] [ai-and-llm/mcp/servers/usefull.md](../wiki/information/ai-and-llm/mcp/servers/usefull.md)
- [ ] [ai-and-llm/ml/3b1b/1.md](../wiki/information/ai-and-llm/ml/3b1b/1.md)
- [ ] [ai-and-llm/ml/relate-ml-llm.md](../wiki/information/ai-and-llm/ml/relate-ml-llm.md)
- [ ] [data/database/index.md](../wiki/information/data/database/index.md)

</details>

<details><summary>教養 `liberal-arts` (30)</summary>

- [ ] [events/gadget.md](../wiki/liberal-arts/events/gadget.md)
- [ ] [events/space.md](../wiki/liberal-arts/events/space.md)
- [ ] [exams/conflict-between-means-ends.md](../wiki/liberal-arts/exams/conflict-between-means-ends.md)
- [ ] [finance/stocks/README.md](../wiki/liberal-arts/finance/stocks/README.md)
- [ ] [game/game-knowhow/Masahiro-Sakurai-on-Creating-Games/A.md](../wiki/liberal-arts/game/game-knowhow/Masahiro-Sakurai-on-Creating-Games/A.md)
- [ ] [game/game-knowhow/PROMOTE.md](../wiki/liberal-arts/game/game-knowhow/PROMOTE.md)
- [ ] [game/game-knowhow/fps-history.md](../wiki/liberal-arts/game/game-knowhow/fps-history.md)
- [ ] [game/game-knowhow/origin-history/capcom.md](../wiki/liberal-arts/game/game-knowhow/origin-history/capcom.md)
- [ ] [game/game-knowhow/origin-history/idol-master.md](../wiki/liberal-arts/game/game-knowhow/origin-history/idol-master.md)
- [ ] [game/game-list/publisher-and-games/indie.md](../wiki/liberal-arts/game/game-list/publisher-and-games/indie.md)
- [ ] [game/game-making/godot/folder-struct-best-practice-and-scene-instance.md](../wiki/liberal-arts/game/game-making/godot/folder-struct-best-practice-and-scene-instance.md)
- [ ] [game/game-making/how-game-studio-black.md](../wiki/liberal-arts/game/game-making/how-game-studio-black.md)
- [ ] [game/game-making/unreal/practice/02_thirdhackslash/README.md](../wiki/liberal-arts/game/game-making/unreal/practice/02_thirdhackslash/README.md)
- [ ] [game/game-strategy/darksoul-1/CHART.md](../wiki/liberal-arts/game/game-strategy/darksoul-1/CHART.md)
- [ ] [game/game-strategy/darksoul-1/STAT-ALLOCATE.md](../wiki/liberal-arts/game/game-strategy/darksoul-1/STAT-ALLOCATE.md)
- [ ] [game/game-strategy/darksoul-2/STAT-ALLOCATE.md](../wiki/liberal-arts/game/game-strategy/darksoul-2/STAT-ALLOCATE.md)
- [ ] [game/game-strategy/darksoul-2/all-weapons.md](../wiki/liberal-arts/game/game-strategy/darksoul-2/all-weapons.md)
- [ ] [game/game-strategy/darksoul-2/save-on-local.md](../wiki/liberal-arts/game/game-strategy/darksoul-2/save-on-local.md)
- [ ] [game/game-strategy/eldenring/MAP.md](../wiki/liberal-arts/game/game-strategy/eldenring/MAP.md)
- [ ] [game/game-strategy/eldenring/chart/collection-of-valuables.md](../wiki/liberal-arts/game/game-strategy/eldenring/chart/collection-of-valuables.md)
- [ ] [game/game-strategy/eldenring/chart/shortest.md](../wiki/liberal-arts/game/game-strategy/eldenring/chart/shortest.md)
- [ ] [game/game-strategy/escape-from-tarkov/README.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/README.md)
- [ ] [game/game-strategy/escape-from-tarkov/quests/09_Ref.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/quests/09_Ref.md)
- [ ] [game/game-strategy/escape-from-tarkov/quests/10_Lightkeeper.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/quests/10_Lightkeeper.md)
- [ ] [game/game-strategy/escape-from-tarkov/quests/11_BTRDriver.md](../wiki/liberal-arts/game/game-strategy/escape-from-tarkov/quests/11_BTRDriver.md)
- [ ] [game/game-strategy/ff7-remake/op.md](../wiki/liberal-arts/game/game-strategy/ff7-remake/op.md)
- [ ] [game/game-strategy/monster-hunter-world/trophy-complete/rare-kankyo-seibutu.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/trophy-complete/rare-kankyo-seibutu.md)
- [ ] [game/game-strategy/monster-hunter-world/world/Tempered-Elder-Dragon-tracks.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/world/Tempered-Elder-Dragon-tracks.md)
- [ ] [game/game-strategy/monster-hunter-world/world/monsters/A-leshen.md](../wiki/liberal-arts/game/game-strategy/monster-hunter-world/world/monsters/A-leshen.md)
- [ ] [military/equipment.md](../wiki/liberal-arts/military/equipment.md)

</details>

<details><summary>理学 `science` (2)</summary>

- [ ] [math/matrix/階段行列.md](../wiki/science/math/matrix/%E9%9A%8E%E6%AE%B5%E8%A1%8C%E5%88%97.md)
- [ ] [universe/Artemis-II.md](../wiki/science/universe/Artemis-II.md)

</details>

<details><summary>開発 `software-engineering` (18)</summary>

- [ ] [architecture/architecture/spa.md](../wiki/software-engineering/architecture/architecture/spa.md)
- [ ] [architecture/architecture/understand-new-codebase.md](../wiki/software-engineering/architecture/architecture/understand-new-codebase.md)
- [ ] [architecture/mermaid/gantt-chart.md](../wiki/software-engineering/architecture/mermaid/gantt-chart.md)
- [ ] [foundations/development-principles/SOST.md](../wiki/software-engineering/foundations/development-principles/SOST.md)
- [ ] [frameworks/web-saas/r.jina.ai.md](../wiki/software-engineering/frameworks/web-saas/r.jina.ai.md)
- [ ] [infra/network/self-signed-certificate.md](../wiki/software-engineering/infra/network/self-signed-certificate.md)
- [ ] [programming-lang/go/why.md](../wiki/software-engineering/programming-lang/go/why.md)
- [ ] [programming-lang/js-and-ts/libraries/electron/localstrage-vs-indexeddb-with-sync-web-and-electron.md](../wiki/software-engineering/programming-lang/js-and-ts/libraries/electron/localstrage-vs-indexeddb-with-sync-web-and-electron.md)
- [ ] [programming-lang/js-and-ts/libraries/electron/whats-this.md](../wiki/software-engineering/programming-lang/js-and-ts/libraries/electron/whats-this.md)
- [ ] [programming-lang/js-and-ts/libraries/file-include-biome-vs-liststaged.md](../wiki/software-engineering/programming-lang/js-and-ts/libraries/file-include-biome-vs-liststaged.md)
- [ ] [programming-lang/js-and-ts/libraries/husky-and-lintstaged.md](../wiki/software-engineering/programming-lang/js-and-ts/libraries/husky-and-lintstaged.md)
- [ ] [quality/debug/usb-debug.md](../wiki/software-engineering/quality/debug/usb-debug.md)
- [ ] [quality/usertest/uiux-test.md](../wiki/software-engineering/quality/usertest/uiux-test.md)
- [ ] [workflow/git/dependabot.md](../wiki/software-engineering/workflow/git/dependabot.md)
- [ ] [workflow/git/empty-commit.md](../wiki/software-engineering/workflow/git/empty-commit.md)
- [ ] [workflow/git/gitignore-only-you.md](../wiki/software-engineering/workflow/git/gitignore-only-you.md)
- [ ] [workflow/git/upstream-base.md](../wiki/software-engineering/workflow/git/upstream-base.md)
- [ ] [workflow/version-control/20260619_alternate-github.md](../wiki/software-engineering/workflow/version-control/20260619_alternate-github.md)

</details>

<details><summary>ツール `tools` (3)</summary>

- [ ] [development-environment/obsidian/README.md](../wiki/tools/development-environment/obsidian/README.md)
- [ ] [hardware/custom-built-PC/pcグラボ問題.md](../wiki/tools/hardware/custom-built-PC/pc%E3%82%B0%E3%83%A9%E3%83%9C%E5%95%8F%E9%A1%8C.md)
- [ ] [operation/setup/work-start.md](../wiki/tools/operation/setup/work-start.md)

</details>
