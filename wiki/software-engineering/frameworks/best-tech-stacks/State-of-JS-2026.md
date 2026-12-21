# State of JS 2026 レポート

2026年12月21日 · @firefly

## 結論（BLUF）

2026年版の変化は3つ。Viteの首位並走、AIによる開発スタイルの激変、そして調査自体の縮小だ。

- **ビルドツールの世代交代**: Viteの利用率が88.5%でwebpack（87.2%）を上回り、webpackは約10年ぶりに首位を明け渡した。差は誤差の範囲内で実質は並走。満足度1位はRolldown（100%）。
- **AIが主役に**: 自分のコードのうちAI生成の割合は、中央値が25%から75%へ。最も使われたAIツールはClaude Code（回答者の59.5%）。一方、心理面への影響は「悪い」側が55.5%と多数派。
- **フロントエンドは固定化**: Reactが87%で首位、Vue.jsは56%（前年比+4pt）。公式は「新しいフレームワークが現れなかったのは記憶にある限り初めて」と述べる。
- **Next.jsは「使われるが好まれない」**: 利用率60%で首位、満足度49%でメタフレームワーク最下位。Astro（95%）とTanStack Start（90%）が高評価。
- **テストはPlaywrightとVitest**: Playwrightが利用率+22ptで最大の伸び。VitestはJest（77.7%）に2.6pt差の75.1%まで接近。
- **ツール環境の再編**: Zedが2位のエディタに、Cloudflareがホスティング2位に、Oxlint/Oxfmtが台頭。
- **要注意**: 回答者は2,627人で、前年（13,002人）の約2割。前年比の増減は偏りと誤差を含む。主催者は「end of an era」と述べ、2027年版の形は未定。

割合の分母は、特に断りがなければ各設問の回答者数（筆者計算）。

## 調査概要

2026年版の回答者は2,627人で、前年の13,002人から約8割減った。経験の長い層が中心の小さな標本として読むのが安全だ。

| 項目      | 2026年版                      | 2025年版                      |
| --------- | ----------------------------- | ----------------------------- |
| 実施期間  | 2026-11-05〜12-05             | 2025-09-24〜11-10             |
| 結果公開  | 2026-12-15                    | 2026-02-03                    |
| 回答者数  | 2,627人                       | 13,002人                      |
| 上位5か国 | 米18%・独9%・仏7%・英5%・露4% | 米16%・独8%・仏7%・英5%・露3% |
| 日本      | 71人（3.3%、7位）             | 340人（7位）                  |

出典: [2026 About](https://2026.stateofjs.com/en-US/about/)、[2026 Demographics](https://2026.stateofjs.com/en-US/demographics/)、[@IT（2025年版）](https://atmarkit.itmedia.co.jp/ait/spv/2603/11/news053.html)。2026年の国別比率は公式の件数（国回答2,136件）から筆者が計算した。

### 回答者の属性（2026年版）

| 項目                 | 値                                                                                                   |
| -------------------- | ---------------------------------------------------------------------------------------------------- |
| 年齢                 | 中央値36歳。30代が42%、30〜40代で67%                                                                 |
| 経験年数             | 中央値12年、平均14.5年。20年以上が28%、10年未満が35%                                                 |
| 会社規模             | 中央値75人。101人以上が46%                                                                           |
| 年収（USD・総額）    | 中央値$70,000、平均$86,671。$100k超が29%                                                             |
| 性別                 | 男性91%、女性5.5%、ノンバイナリー等2.9%                                                              |
| 主な職種             | Software Engineer 320、Developer 235、Senior Engineer 227、Frontend Developer 157（自由記述1,828件） |
| 担当領域（複数回答） | フロントJS/TS 95%、フロントCSS 82%、バックエンド70%                                                  |

### 読み方の注意

- **誤差が約2倍**: 50%付近の95%誤差は、前年の±0.9ptから±1.9ptに広がった（単純無作為抽出を仮定した筆者計算）。
- **時期のずれ**: 調査が約6週間後ろにずれた。AIツールの普及が速い分野では、この差も効く。
- **設問の変更**: 「欠けている機能」の設問は「JavaScript」から「JavaScript/TypeScript」に変わった。SignalsとPipe Operatorは自由記述の多さから通常の選択肢に昇格した。
- **取得できなかったもの**: 各ツールの利用率・認知度・関心の個別値の多くは、公式ページでグラフ内に収まり本文テキストに出ない。このレポートの数値は、本文に出ていた範囲に限る。2026年版のTypeScript利用割合（TS only / mixed / JS only）も確認できなかった。
- **読んでいないページ**: 紹介、Tシャツ、リソース、メタデータの各ページ。

出典の確認は公式サイト（[2026.stateofjs.com](https://2026.stateofjs.com/en-US/)）で行える。ページ内容の抽出は自動処理のため、重要な数値は公式で再確認してほしい。

## カテゴリ別の結果

利用率の上位は大きく変わらず、満足度の上位が入れ替わった。カテゴリごとに利用率・満足度・動きを並べる。

表の読み方は3点。利用率は公式の「利用経験」表（小数）を優先し、同表に無いものは時系列図由来の整数値（\*印、[Publickey](https://www.publickey1.jp/blog/26/state_of_java_script_2026ai.html)経由）を使う。満足度は利用率10%以上の技術が対象の公式ティア表の値。「—」は本文から確認できなかったもの。

### ビルドツール

Viteが利用率で首位に立ち、webpackは満足度21%まで落ちた。公式は「The king is dead, long live the king!」と表現する。

| ツール    | 利用率 | 満足度 | メモ                                  |
| --------- | ------ | ------ | ------------------------------------- |
| Vite      | 88.5%  | 97%    | 2025年版は利用84%・満足98%            |
| webpack   | 87.2%  | 21%    | 2025年版の満足度26%からさらに低下     |
| esbuild   | 63.5%  | 87%    |                                       |
| tsc CLI   | —      | 75%    |                                       |
| Rollup    | —      | 83%    |                                       |
| Turbopack | —      | 58%    | 2025年版の利用率は28%                 |
| SWC       | —      | 80%    |                                       |
| Parcel    | —      | 61%    |                                       |
| Rolldown  | —      | 100%   | 満足度1位。利用率の伸びは+21pt（3位） |
| Rspack    | —      | 91%    |                                       |
| tsup      | —      | 83%    | Rolldown製の後継tsdownが登場          |

利用率の順位は、webpackとVite（88%で並ぶ）、esbuild、tsc CLI、Rollup、Turbopack、SWC、Parcel、Bunの順。試したビルドツール数の中央値は5、満足度の平均は3.7/5。

出典: [Libraries](https://2026.stateofjs.com/en-US/libraries/)、[Build Tools](https://2026.stateofjs.com/en-US/libraries/build-tools/)、[Publickey](https://www.publickey1.jp/blog/26/state_of_java_script_2026ai.html)、[InfoQ（2025年版）](https://www.infoq.com/news/2026/03/state-of-js-survey-2025)。

### フロントエンドフレームワーク

Reactの首位は動かないが、満足度は70%で、公式によれば10回連続で前年を下回った。上位の顔ぶれは4年間ほぼ同じだ。

| FW      | 利用率              | 満足度 | 好意度指数 2024→2025→2026 |
| ------- | ------------------- | ------ | ------------------------- |
| React   | 86.1%（図では87%）  | 70%    | +35.4 → +31.0 → +27.0     |
| Vue.js  | 56%\*（前年比+4pt） | 83%    | +29.8 → +27.7 → +23.5     |
| Angular | 48%\*（横ばい）     | 39%    | −19.2 → −25.7 → −35.0     |
| Svelte  | 31%\*               | 87%    | —                         |
| Preact  | 順位のみ            | 78%    | —                         |
| Lit     | 順位のみ            | 71%    | —                         |
| Solid   | 順位のみ            | 91%    | —                         |
| HTMX    | 順位のみ            | 71%    | —                         |

好意度指数は公式「Changes over time」図の値で、肯定的意見と否定的意見の差と読める。

- 公式は「前回調査以降、新しいフロントエンドフレームワークが現れなかったのは記憶にある限り初めて」と述べる。
- 経験したフレームワーク数の中央値は3（平均2.8）。満足度の平均は3.6/5。
- 「リーディングリスト」（あとで学びたい技術）の上位はSvelte 438、Solid 432、TanStack Start 427。

出典: [Libraries](https://2026.stateofjs.com/en-US/libraries/)、[Front-end Frameworks](https://2026.stateofjs.com/en-US/libraries/front-end-frameworks/)、[Features](https://2026.stateofjs.com/en-US/features/)、[Publickey](https://www.publickey1.jp/blog/26/state_of_java_script_2026ai.html)。

### メタフレームワーク

Next.jsは利用率トップのまま、満足度は49%でカテゴリ最下位になった。AstroとTanStack Startが高評価を集める。

| FW             | 利用率             | 満足度 | 好意度指数 2024→2025→2026 |
| -------------- | ------------------ | ------ | ------------------------- |
| Next.js        | 59.8%              | 49%    | +12.3 → −3.1 → −13.8      |
| Astro          | 34%\*              | 95%    | —                         |
| Nuxt           | 順位のみ           | 76%    | —                         |
| SvelteKit      | 順位のみ           | 89%    | —                         |
| TanStack Start | 初登場（順位のみ） | 90%    | 「試したい」が最多        |
| Docusaurus     | 順位のみ           | 60%    | —                         |
| Remix          | 順位のみ           | 56%    | —                         |
| SolidStart     | 順位のみ           | —      | —                         |

- 公式コメントによると、Gatsbyがランキングから外れたことで、Next.jsが満足度の最下位になった。Analogも満足度90%超とされる（利用率は低い）。
- 使っているメタフレームワーク数の中央値は1。未使用は648人（25%）。満足度の平均は3.4/5。
- 自由記述で名前が挙がった他のフレームワーク: VitePress 6、Eleventy 6、void 5、React Router 5。

出典: [Libraries](https://2026.stateofjs.com/en-US/libraries/)、[Meta-Frameworks](https://2026.stateofjs.com/en-US/libraries/meta-frameworks/)、[Publickey](https://www.publickey1.jp/blog/26/state_of_java_script_2026ai.html)、[JavaScript Weekly #815](https://javascriptweekly.com/issues/815)。

### バックエンドフレームワーク

Honoは満足度96%で上位を保つが、昨年の1位から他の3つに抜かれた。利用率はExpressが圧倒的だ。

| FW       | 利用率 | 満足度 | メモ                            |
| -------- | ------ | ------ | ------------------------------- |
| Express  | 79.9%  | 76%    | 全ライブラリ中で利用率4位       |
| Hono     | —      | 96%    | 昨年の満足度1位                 |
| Fastify  | —      | 89%    | —                               |
| tRPC     | —      | 82%    | —                               |
| NestJS   | —      | 69%    | —                               |
| Strapi   | —      | 41%    | —                               |
| ElysiaJS | 低い   | 100%   | 満足度アワードの2位（h3と同率） |
| h3       | 低い   | 100%   | 同上                            |

- 使っているバックエンドFW数の中央値は2。未使用は507人（19%）。公式は、一度選んだFWから乗り換えにくい傾向を指摘する。
- 自由記述の上位: Koa 8、Effect 7（順位+3、公式は利用の増加に言及）。

出典: [Libraries](https://2026.stateofjs.com/en-US/libraries/)、[Back-end Frameworks](https://2026.stateofjs.com/en-US/libraries/back-end-frameworks/)、[Awards](https://2026.stateofjs.com/en-US/awards/)。

### テスト

Playwrightが利用率+22ptで最大の伸びを見せ、VitestはJestに2.6pt差まで迫った。

| ツール              | 利用率   | 満足度 | 好意度指数 2024→2025→2026 |
| ------------------- | -------- | ------ | ------------------------- |
| Jest                | 77.7%    | 54%    | —                         |
| Vitest              | 75.1%    | 99%    | +43.3 → +52.2 → +68.3     |
| Playwright          | 72.4%    | 95%    | +35.5 → +43.0 → +58.0     |
| Storybook           | 64.2%    | 69%    | —                         |
| Cypress             | 順位のみ | 42%    | —                         |
| Testing Library     | 順位のみ | 89%    | —                         |
| Puppeteer           | 順位のみ | 65%    | —                         |
| Selenium            | 順位のみ | 17%    | —                         |
| Mock Service Worker | —        | 86%    | —                         |
| Node Test Runner    | —        | 86%    | —                         |
| bun test            | —        | 86%    | —                         |

- 2025年版の利用率はJestが75%（今回は+3pt）。2025年版の伸びはVitestとPlaywrightがともに+14pt。
- 公式は、VitestがJestを抜く寸前だったと述べ、Vitestを事実上のカテゴリ首位と位置づける。
- 試したテストツール数の中央値は5。未使用は340人（13%）。満足度の平均は3.6/5。

出典: [Libraries](https://2026.stateofjs.com/en-US/libraries/)、[Testing](https://2026.stateofjs.com/en-US/libraries/testing/)、[Publickey](https://www.publickey1.jp/blog/26/state_of_java_script_2026ai.html)、[@IT（2025年版）](https://atmarkit.itmedia.co.jp/ait/spv/2603/11/news053.html)。

### ランタイムとホスティング

Node.jsは約9割で不動だ。Bunは好感度が高く、Denoは存在感を失い、Cloudflareがホスティングで2位に上がった。

| ランタイム         | 回答者比 | 順位変化 | 感情スコア |
| ------------------ | -------- | -------- | ---------- |
| Node.js            | 89.8%    | —        | +0.29      |
| Browser            | 88.4%    | —        | −0.19      |
| Service Workers    | 23.2%    | +1       | +0.22      |
| Bun                | 21.4%    | −1       | +0.65      |
| Cloudflare Workers | 15.3%    | —        | +0.60      |
| Deno               | 7.8%     | —        | +0.45      |
| Hermes             | 2.8%     | —        | +0.21      |

| ホスティング | 回答者比 | 順位変化 | 感情スコア |
| ------------ | -------- | -------- | ---------- |
| AWS          | 37.2%    | —        | +0.67      |
| Cloudflare   | 34.1%    | +3       | +0.73      |
| GitHub Pages | 33.7%    | —        | +0.19      |
| Vercel       | 30.8%    | −2       | +0.56      |
| Netlify      | 19.1%    | −1       | +0.45      |
| Azure        | 15.5%    | +1       | +0.53      |
| 利用なし     | 11.3%    | +6       | −0.39      |
| Google Cloud | 11.1%    | +2       | +0.49      |
| Hetzner      | 10.4%    | +2       | +0.20      |
| Firebase     | 9.9%     | −4       | +0.43      |

- AWSの回答者比は前年から10pt低下（Publickey）。
- エッジ/サーバーレスの実行環境は、利用なし44.3%、Cloudflare Workers 27.5%（+1）、AWS Lambda 23.3%（−1）、Vercel Functions 12.7%。公式はCloudflare Workersを支配的なエッジ環境と評価する。
- 公式コメントは「Bunは健在、Denoは消えつつある」という趣旨。

割合の分母は設問の回答者数（ランタイム2,337人、ホスティング2,198人、エッジ1,961人）。感情スコアは公式表の値で、範囲の定義は未確認。

出典: [Other Tools](https://2026.stateofjs.com/en-US/other-tools/)、[Publickey](https://www.publickey1.jp/blog/26/state_of_java_script_2026ai.html)。

### エディタ

Zedが2位に浮上し、VS Codeの一強に挑む形になった。Cursorは3つ順位を落として5位だ。

| エディタ      | 回答者比 | 順位変化 | 感情スコア |
| ------------- | -------- | -------- | ---------- |
| VS Code       | 77.4%    | —        | +0.19      |
| Zed           | 19.8%    | +3       | +0.25      |
| Vim           | 19.2%    | +1       | +0.20      |
| WebStorm      | 16.3%    | −1       | +0.37      |
| Cursor        | 14.2%    | −3       | +0.26      |
| Sublime Text  | 6.9%     | —        | —          |
| Neovim        | 59人     | +1       | +0.16      |
| IntelliJ IDEA | 44人     | +1       | —          |
| Emacs         | 27人     | +1       | —          |
| VSCodium      | 26人     | +6       | —          |

分母は2,249人。公式はCursorの落ち込みを「買収後の大きな低下」と記している。

出典: [Other Tools](https://2026.stateofjs.com/en-US/other-tools/)、[JavaScript Weekly #815](https://javascriptweekly.com/issues/815)。

### ユーティリティとライブラリ

OxlintとOxfmtが新顔として急伸し、Zodは依然として伸びている。

| 区分                      | 順位と回答者比（順位変化）                                                                                                                                             |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| リンター等（n=2,265）     | ESLint 81.9% / Prettier 75.7% / nvm 50.3% / Oxlint 31.9%（+4）/ Babel 27.3%（−1）/ Oxfmt 26.5% / Biome 20.8%（−2）/ Vite+ 18.6% / fnm 10.1%（−2）                      |
| ライブラリ（n=2,262）     | Zod 56.6% / date-fns 38.3%（+1）/ Lodash 30.8%（−1）/ Day.js 19.8%（+1）/ Moment 19.4%（−1）/ RxJS 16.2% / core-js 14.6%（+3）/ jQuery 13.2%（−1）/ Valibot 9.2%（+4） |
| グラフィックス（n=1,991） | Chart.js 30.4%（+1）/ Three.js 29.4%（+1）/ 利用なし 28.8%（−2）/ D3 22.9% / Motion 14.5% / GSAP 13.2% / Lottie 12.7% / Highcharts 10.1%（+6）/ ECharts 8.2%（+3）     |
| Web Components（n=2,292） | 使わない 57.8% / 自作 28.4% / 他者製を利用 22.3% / AIで生成 17.1%                                                                                                      |

- 公式コメント: ZodはtRPCとTanStack Startのユーザーに特に人気。Three.jsやD3の伸びはAIコーディングエージェントが後押ししている可能性がある。
- Web Componentsは、State of HTMLでも見られたとおり、まだ広く普及していない。

出典: [Other Tools](https://2026.stateofjs.com/en-US/other-tools/)。

### 言語機能とTC39提案

Temporalへの関心が最多で、「欠けている機能」では静的型付けが4年ぶりに首位を明け渡した。

| 注目している提案（n=2,465）   | 人数  | 割合  |
| ----------------------------- | ----- | ----- |
| Temporal                      | 1,569 | 63.7% |
| Signals                       | 1,041 | 42.2% |
| Pipe Operator (`\|>`)         | 860   | 34.9% |
| Decorators                    | 725   | 29.4% |
| Iterator Methods              | 634   | 25.7% |
| `map.getOrInsert()`           | 560   | 22.7% |
| Async Context                 | 393   | 15.9% |
| Explicit Resource Management  | 332   | 13.5% |
| なし                          | 250   | 10.1% |
| JSON.parse source text access | 240   | 9.7%  |

上記以外の提案は、Deferring Module Evaluation 182、ShadowRealm API 146、Decorator Metadata 146、Iterator Sequencing 107、Joint Iteration 80、Source Phase Imports 79。

| 欠けていると感じる機能（n=2,409）  | 人数  | 割合  | 2025年版   |
| ---------------------------------- | ----- | ----- | ---------- |
| 標準ライブラリ（Standard Library） | 1,196 | 49.6% | 48%        |
| 静的型付け（Static typing）        | 1,181 | 49.0% | 55%（1位） |
| Signals                            | 830   | 34.5% | 30%        |
| パターンマッチング                 | 690   | 28.6% | —          |
| Pipe Operator                      | 685   | 28.4% | —          |
| Observable                         | 413   | 17.1% | —          |
| JavaScript Structs                 | 392   | 16.3% | —          |
| Async Context                      | 295   | 12.2% | —          |

- 設問が「JavaScript」から「JavaScript/TypeScript」に変わった。公式は、これが静的型付けの順位低下の一因か、型を「欠けている」と感じなくなった可能性を挙げる。
- Temporalは、前年にやや関心が下がったあと再び注目された。公式は、主要4ブラウザでの提供が近いとする。
- SignalsとPipe Operatorは自由記述の多さから通常の選択肢に昇格し、上位に入った。

出典: [Features](https://2026.stateofjs.com/en-US/features/)、[@IT（2025年版）](https://atmarkit.itmedia.co.jp/ait/spv/2603/11/news053.html)。

### AI

AI生成コードの割合の中央値は、1年で25%から75%に跳ね上がった。最多利用はClaude Codeで、心理面への影響は否定側が多数だった。

```
AI生成コードの割合（# = 約25人、n=2,325、中央値75%）
  0%   ######                150   6.5%
 12.5% #######               173   7.4%
 25%   #######               186   8.0%
 37.5% ####                   92   4.0%
 50%   ########              192   8.3%
 62.5% #######               174   7.5%
 75%   ##################    438  18.8%
 87.5% ######################## 590  25.4%
100%   #############         330  14.2%
```

75%以上と答えた人は58.4%（1,358人）、25%以下は21.9%（509人）。

| AIツール（n=2,306・複数回答） | 人数  | 割合  |
| ----------------------------- | ----- | ----- |
| Claude Code                   | 1,371 | 59.5% |
| Claude                        | 975   | 42.3% |
| ChatGPT                       | 835   | 36.2% |
| GitHub Copilot                | 746   | 32.4% |
| Google Gemini                 | 460   | 19.9% |
| OpenAI Codex                  | 426   | 18.5% |
| OpenCode                      | 420   | 18.2% |
| Cursor                        | 343   | 14.9% |
| DeepSeek                      | 194   | 8.4%  |
| Antigravity                   | 182   | 7.9%  |
| 使っていない                  | 152   | 6.6%  |
| Grok                          | 125   | 5.4%  |
| JetBrains AI                  | 100   | 4.3%  |
| CodeRabbit                    | 99    | 4.3%  |
| Cline                         | 38    | 1.6%  |
| Windsurf                      | 26    | 1.1%  |
| Amazon Q Developer            | 26    | 1.1%  |

| 設問                                         | 否定側 | 中立  | 肯定側 | 中央値 |
| -------------------------------------------- | ------ | ----- | ------ | ------ |
| AIがJS/TSエコシステムに与える影響（n=2,309） | 34.8%  | 17.1% | 48.2%  | 50%    |
| AIが自分の精神面に与える影響（n=2,326）      | 55.5%  | 15.4% | 29.1%  | 38%    |
| 新しい技術の習得でのAI依存度（n=2,315）      | —      | —     | —      | 50%    |

- Claude Codeの利用者はCodexの3倍超。公式は、ClaudeとClaude Codeが競合を大きく引き離したと記す。
- 2025年版（2024→2025年の変化）は、Claude 22%→44%、Cursor 11%→26%、ChatGPT 68%→60%（[InfoQ](https://www.infoq.com/news/2026/03/state-of-js-survey-2025)）。選択肢の構成が異なる可能性があり、参考値。
- 自由記述（607件）の主題は、開発者への影響195、技術面の影響131、反AI 124、賛AI 114、キャリア114、業界85、中立71、倫理34、コード補助28、環境26。
- 公式の見立ては、AIの影響は期待された生産性の向上と引き換えに、スキルの衰えや仕事の楽しさの低下という懸念が出ているというもの。

出典: [AI](https://2026.stateofjs.com/en-US/ai-usage/)、[JavaScript Weekly #815](https://javascriptweekly.com/issues/815)。

## ランキングと前年比

アワードは、採用の伸びがPlaywright、満足度がRolldown、関心がVitestに渡り、Next.jsは最もコメントを集めた。関心の数値は前年より全体に低い。

### アワード

| 部門                                   | 2026年版                                                 | 2025年版                                       |
| -------------------------------------- | -------------------------------------------------------- | ---------------------------------------------- |
| 最も採用された技術（利用経験の前年差） | Playwright（+22pt）、Vitest（+21pt）、Rolldown（+21pt）  | Vitest +14pt、Playwright +14pt、Turbopack +9pt |
| 最高満足度                             | Rolldown（100%、利用者数が最多）、ElysiaJS 100%、h3 100% | Vite 98%、Vitest 97%、Hono 95%                 |
| 最高関心                               | Vitest 74%、Playwright 71%、Vite 67%                     | Vitest 83%、Rolldown 80%、Playwright 76%       |
| 最多コメント                           | Next.js 16件、webpack 15件、Svelte 13件                  | Next.js 69件、webpack 59件、React 51件         |

コメント数の減少は、回答者数が約5分の1になったことを反映している。出典: [Awards](https://2026.stateofjs.com/en-US/awards/)、[@IT（2025年版）](https://atmarkit.itmedia.co.jp/ait/spv/2603/11/news053.html)。

### 満足度ティア（全カテゴリ横断）

利用率10%以上の技術のうち、満足度90%以上（Sティア）は9件で、ビルド・テスト系が5件を占める。ティアの境界は表から逆算した値（S≥90、A 80〜89、B 60〜79、C<60）。

| ティア | 技術（満足度%）                                                                                                                                                                       |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S      | Rolldown 100、Vitest 99、Vite 97、Hono 96、Playwright 95、Astro 95、Rspack 91、Solid 91、TanStack Start 90                                                                            |
| A      | Testing Library 89、Fastify 89、SvelteKit 89、esbuild 87、Svelte 87、bun test 86、Node Test Runner 86、Mock Service Worker 86、Bun 85、tsup 83、Rollup 83、Vue.js 83、tRPC 82、SWC 80 |
| B      | Preact 78、Express 76、Nuxt 76、tsc CLI 75、HTMX 71、Lit 71、Deno 70、React 70、Storybook 69、NestJS 69、Puppeteer 65、Parcel 61、Docusaurus 60                                       |
| C      | Turbopack 58、Remix 56、Jest 54、Next.js 49、Cypress 42、Strapi 41、Angular 39、webpack 21、Selenium 17                                                                               |

公式の散布図の読み解きは、テストとビルドツールは「高利用・高満足」の領域に多いこと。メタフレームワークとバックエンドは、評価は高いが利用の少ない技術が目立つこと。フロントエンドは中間に散らばること。出典: [Libraries](https://2026.stateofjs.com/en-US/libraries/)。

### 利用率の前年差（取得できた範囲）

| 技術                | 前年差・値              | 出典                     |
| ------------------- | ----------------------- | ------------------------ |
| Playwright          | +22pt（72.4%）          | 公式Libraries            |
| Vitest              | +21pt（75.1%）          | 公式Awards               |
| Rolldown            | +21pt                   | 公式Awards               |
| Vite                | 84% → 88.5%（+4.5pt）   | InfoQ、公式Libraries     |
| React               | 83.6% → 86.1%（+2.5pt） | InfoQ、公式Libraries     |
| Vue.js              | +4pt（56%）             | Publickey                |
| Jest                | 75% → 77.7%（+3pt）     | Publickey、公式Libraries |
| Next.js             | 59% → 59.8%（+0.8pt）   | InfoQ、公式Libraries     |
| webpack             | 87% → 87.2%（+0.2pt）   | InfoQ、公式Libraries     |
| Angular             | 48%（横ばい）           | Publickey                |
| AWS（ホスティング） | −10pt（37.2%）          | Publickey                |

前年の値は[InfoQ](https://www.infoq.com/news/2026/03/state-of-js-survey-2025)と[Publickey](https://www.publickey1.jp/blog/26/state_of_java_script_2026ai.html)の記述による。標本が変わっているため、1〜2pt程度の差は誤差の範囲だ。

### 好意度指数の2年間の変化（2024→2026）

公式のChanges over time図の値から、2024年と2026年の差を計算した。Next.jsの下落が最大で、VitestとPlaywrightの上昇が際立つ。

```
好意度指数の変化（pt、1文字 = 約2pt）
Next.js     -26.1 <<<<<<<<<<<<<|
Angular     -15.8      <<<<<<<<|
React        -8.3          <<<<|
Vue.js       -6.3           <<<|
Vite         +8.7              |>>>>
Playwright  +22.5              |>>>>>>>>>>>
Vitest      +25.0              |>>>>>>>>>>>>>
```

認知度と関心の個別値は本文テキストに出ておらず、ここには載せていない。

## 課題・悩み・自由記述

フロントエンド・メタフレームワーク・バックエンドの悩みの1位は「認知負荷（cognitive overload）」、ビルドは「設定」、テストは「モック」で、ツールが成熟しても複雑さへの不満は減っていない。

| カテゴリ（回答数）      | 上位の悩み（件数）                                                                                                     |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| フロントエンドFW（644） | 認知負荷 204、React 125、エコシステム 63、パフォーマンス 52、破壊的変更 44、肥大化 43                                  |
| メタフレームワーク      | 認知負荷 93、Next.js 50、サーバー・クライアント間通信 41、肥大化 25、ロックイン 20、デプロイ 20                        |
| バックエンドFW          | 認知負荷 39、オールインワンFWの不在 17、サーバー側のJavaScript 15、Express 13、ツール 12、パフォーマンス 12、NestJS 12 |
| ビルドツール（219）     | 設定 57、認知負荷 35、ビルド時間 26、ビルドツール 24、バンドラー 23                                                    |
| テスト                  | モック 50、パフォーマンス 49（+16）、認知負荷 29、不安定なテスト 26、設定 25                                           |
| 言語（564）             | 静的型付け 176、パフォーマンス 49、認知負荷 45、標準ライブラリ 38、構文 36                                             |
| ブラウザAPI（485）      | ブラウザ間の差・対応 270、システム機能へのアクセス 36、認知負荷 33、開発者体験 30、教育 25                             |

- **Next.jsへの不満**: メタフレームワークの悩みの2位がNext.js自体で、公式はベンダーロックインへの言及が多いと記す。
- **Reactへの不満**: フロントエンドの悩みの2位がReact自体。公式は「選択肢の多さと認知的な複雑さは今も課題」と述べる。
- **テストの性能**: テストの悩みで「パフォーマンス」が前年比+16と急増した。公式はCIの遅さを懸念する。モックは依然として最大の悩みだが、AIが一部を和らげうるとする。
- **ビルドの設定**: Viteのような低設定ツールが普及しても、設定の悩みは最多のままだ。
- **言語の悩み**: 静的型付けへの不満が最多。公式は、TypeScriptの安全性に慣れた開発者が型をJavaScript自体に望むようになったと読む。
- **ブラウザAPI**: 悩みの最大要因はブラウザ間のサポート差で、Web BluetoothやIndexedDBなどネイティブAPIの扱いにくさが続く。

### 満足度（5段階の平均）

| カテゴリ           | 平均 |
| ------------------ | ---- |
| ビルドツール       | 3.7  |
| フロントエンドFW   | 3.6  |
| テスト             | 3.6  |
| メタフレームワーク | 3.4  |

2025年版の総合満足度は3.8/5で5年連続の横ばいと報じられた（InfoQ）。カテゴリ別の設問とは範囲が異なる可能性があり、直接の比較は避ける。

### 公式の序文と結論

- 序文: 編集者のSacha Greif氏は、フロントエンドのイベントで話題がAI一色になっていたことに触れ、ReactとVueを比べる議論は時代遅れに感じられると述べる。一方、JavaScriptはWebの言語であり続け、ブラウザAPIの進化で可能性はまだ大きいとする。
- 結論: 調査は10年の節目を迎え「一つの時代の終わり」だと述べる。AIがライブラリを選ぶ時代に同じ形式で調査を続ける意味があるのか、と問い、形式を変える決断に踏み出すとする。2027年版が存続するかは未定。

出典: [Front-end Frameworks](https://2026.stateofjs.com/en-US/libraries/front-end-frameworks/)、[Meta-Frameworks](https://2026.stateofjs.com/en-US/libraries/meta-frameworks/)、[Back-end Frameworks](https://2026.stateofjs.com/en-US/libraries/back-end-frameworks/)、[Build Tools](https://2026.stateofjs.com/en-US/libraries/build-tools/)、[Testing](https://2026.stateofjs.com/en-US/libraries/testing/)、[Features](https://2026.stateofjs.com/en-US/features/)、[トップページ](https://2026.stateofjs.com/en-US/)、[Conclusion](https://2026.stateofjs.com/en-US/conclusion/)。

## 分析（筆者の見立て）

2026年は「主役交代が数字で確認できた年」であり、同時に「測定の前提が揺らいだ年」でもある。以下は調査の数字に基づく解釈で、仮説を含む。年号などの歴史的背景は筆者の知識で、今回は出典を確認していない。

### 1. ビルドツール: 世代交代の最終段階

- webpackは利用率87.2%・満足度21%、Viteは88.5%・97%。使われる理由が「既存資産」か「新規選択」かで評価が分かれる典型だ。
- Viteとwebpackの利用率差は1.3ptで、誤差（±1.9pt）の範囲内。重要なのは単年の逆転ではなく、前年のVite 84%対webpack 87%からの傾きだ。
- 歴史的背景: タスクランナー（Grunt 2012、Gulp 2013）からバンドラー（webpack 2012年登場、2015年以降に主流）へ、さらにネイティブ開発サーバーとRollup系（esbuild、Vite 2020年）へと、数年ごとに主役が替わってきた。次は、Viteと同じ開発元（VoidZero）のRust製バンドラーRolldownが台頭する段階だ。

### 2. AI: 「中央値75%」をどう読むか

- AI生成コード比率の中央値が25%から75%になったのは大きい。ただし自己申告の概算で、標本も約5分の1に縮んでいる。AIに前向きな層が残った可能性があり、水準は割り引いて見る。方向性は、Claude Codeが59.5%でCodexの3倍超という分布とも整合する。
- エコシステム全体への影響は肯定48.2%対否定34.8%と前向きだが、自分の精神面への影響は肯定29.1%対否定55.5%と後ろ向きだ。「社会には期待、自分の仕事には不安」という二重構造がある。
- 歴史的背景: 抽象度の上昇は毎回反発を伴った。1957年のFORTRAN登場時も、手書きのアセンブリを求める声があったとされる。Brooksの『銀の弾などない』（1986）は、複雑さを「偶有的」と「本質的」に分けた。AIが減らすのは前者（定型コード）で、悩みの1位が「認知負荷」であることは、後者（選択と設計）が残っていることを示す。
- 仮説: コストが下がると総量が増える（ジェボンズのパラドックス）なら、レビューと保守の負荷が次の課題になる。今回の自由記述で「スキルの衰え」「仕事の楽しさの低下」が挙がっている点と合致する。

### 3. Next.js: 「普及が先、不満があと」の型

- Next.jsは利用率が59%→59.8%で横ばいだが、好意度指数は+12.3→−3.1→−13.8と2年で26pt下がった。満足度49%はメタフレームワークで最下位だ。
- 悩みの上位に「認知負荷」93件に続き「Next.js」自体が50件、ロックインが20件ある。複雑化とベンダー依存への不満が中心だ。
- 歴史的背景: 普及の後に不満が顕在化する型は繰り返し現れる。2016年のAngularJSからAngular 2への断絶、いまも298人が使うjQuery（感情スコア−0.17）、満足度21%のwebpack。普及が後期多数派に広がると熱量が下がる（ロジャーズの普及理論、1962）。Lehmanの法則（進化するシステムは複雑さを増す）とも整合する。
- ただし満足度49%は半数近くが満足という意味で、崩壊ではない。Gatsbyの消滅で比較対象が減った効果もある（公式コメント）。

### 4. インフラ企業がツールチェーンを持つ時代

- Cloudflareは2026年にAstro（1月16日発表）、VoidZero（6月上旬の報道）、Deno（10月9日の報道）の各チームを迎えた。VoidZeroはVite・Vitest・Rolldown・Oxcの開発元だ。
- 調査側では、Cloudflareがホスティング2位（34.1%、+3）で、Workersがエッジ実行環境の首位（27.5%）。Vercelは4位（30.8%、−2）。「Next.js＋Vercel」と「Vite/Astro＋Cloudflare」という2つの陣営が見える（筆者の整理）。
- 歴史的背景: 2010年代はGoogle（Angular）、Meta（React）、Microsoft（TypeScript）が企業主導で標準を作った。2014年にNode.jsの有志がio.jsをフォークし、2015年にNode.js Foundationで統合した例は、特定企業への統治集中への反応として参考になる。Conwayの法則（組織構造は設計に反映される）に従えば、Cloudflare傘下のツールはWorkersとの統合が深まりやすい。
- 注意: 買収は各社の発表と報道による（[Cloudflare](https://www.cloudflare.com/press/press-releases/2026/cloudflare-acquires-astro-to-accelerate-the-future-of-high-performance-web-development/)、[The New Stack: VoidZero](https://thenewstack.io/cloudflare-voidzero-acquisition-vite/)、[The New Stack: Deno](https://thenewstack.io/cloudflare-acquires-deno-ryan-dahl/)）。後者の要約はDenoのランタイムが縮小される方向と伝えるが、記事の全文は読んでいない。VoidZero側はVite・Vitest・Rolldown・Oxcの各プロジェクトをオープンソースのまま維持すると表明したと報じられている（[Dealroom](https://dealroom.co/news/133778-cloudflare-acquires-voidzero-the-company-behind-vite-to-power-the-agenti/)）。

### 5. 調査の縮小をどう扱うか

- 回答者は13,002人から2,627人へ約8割減り、最多コメントのNext.jsも69件から16件に減った。回答層は経験年数の中央値が12年と長い。
- 仮説（未検証）: ①実施時期と告知の違い。②AIがライブラリを選ぶ時代に「次に何を学びたいか」を問う調査の意味が薄れた（主催者の問題意識で、[Publickey](https://www.publickey1.jp/blog/26/state_of_java_script_2026ai.html)も同趣旨の推測をしている）。
- 使い方: 順位と方向性は読めるが、1〜2ptの差は誤差として扱う。前年比は、公式のコメントや複数の情報源と合わせて見る。

### 6. 型と言語: 「TypeScriptが勝った」後の風景

- 「欠けている機能」で静的型付けは1位から2位になった（55%→49%）。ただし設問が「JavaScript/TypeScript」に変わっており、比較には注意が要る。2025年版ではTypeScriptのみで書く人が40%（2024年は34%）、JavaScriptのみは6%だった。
- それでも言語の悩みの1位は静的型付けで176件あり、型をJavaScript自体に望む声は続く。歴史的には、型注釈をJS本体に取り込む提案（Type Annotations）が2022年にTC39で議論入りした。
- Temporal（関心63.7%）は、Moment 19.4%・date-fns 38.3%の利用がまだ多い日付処理の標準化への期待と重なる。Momentは2020年からメンテナンスモードにある。

### 7. ツールのネイティブ化: 速度への回帰

- 満足度の序列は、Rolldown（Rust）100%、Rspack（Rust）91%、esbuild（Go）87%、SWC（Rust）80%、webpack（JS）21%と、ネイティブ実装ほど高い。Oxlint 31.9%（+4）とOxfmt 26.5%、Zed（2位、+3）も同じ流れにある。
- テストでも「パフォーマンス」の悩みが+16と急増し、公式はCIの遅さを懸念する。
- 歴史的背景: Babel、ESLint、Prettier、webpackなど「JSのツールをJSで書く」時代から、2020年のesbuild以降は速度重視の実装へ移ってきた。相関の観察であり、因果は示せない。

## 今後の注目ポイント

次の1年で動くのは、調査の形、Viteを軸にした統合、AI前提のツール選定、標準化の4点だ。

### ウォッチリスト

| 項目                         | 今回の数字                                                  | 次に見るサイン                                               |
| ---------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------ |
| State of JS 2027の存続と形式 | 主催者は「end of an era」と述べ、2027年版は未定             | 形式変更の告知、回答者数の回復                               |
| Vitest対Jest                 | 75.1%対77.7%（差2.6pt）、Vitestは+21pt                      | 同じ形式で続く場合の逆転。満足度はVitest 99%、Jest 54%       |
| Vite・Rolldown・Oxcの統合    | Rolldown満足度100%、Oxlint 31.9%、Vite+ 18.6%               | Cloudflare傘下での統合方針、OSSとしての中立性の維持          |
| Next.jsの評価                | 満足度49%、好意度指数−13.8、ロックイン言及20件              | 指数の下げ止まり、Astro（34%）とTanStack Startの利用率の伸び |
| TanStack Start               | 満足度90%、リーディングリスト427、利用率は順位のみ確認      | 利用率が10%を超えるか                                        |
| AIコーディング               | 生成比率の中央値75%、Claude Code 59.5%、精神面は否定側55.5% | 設問が「何を任せるか」「品質・レビュー」に移るか             |
| Deno                         | 回答者比7.8%、公式は「薄れつつある」                        | Cloudflare合流後のロードマップ、Bun（21.4%）との差           |
| Temporal・Signals・Pipe      | 関心63.7%・42.2%・34.9%                                     | 主要ブラウザでの提供状況、標準化の進み方                     |

### 筆者の予測（外れうる）

| 予測                                                   | 根拠                                                     | 確度                     |
| ------------------------------------------------------ | -------------------------------------------------------- | ------------------------ |
| Vitestが利用率でJestを上回る                           | 差2.6pt、前年比+21ptと勢い、満足度の差が大きい           | 中〜高（形式が同じ場合） |
| Next.jsの利用率は当面50%台後半を保つ                   | 既存資産の大きさ。満足度は下がっても移行には時間がかかる | 中                       |
| ホスティングでCloudflareがAWSに並ぶ                    | 差3.1pt、AWSは−10pt、Cloudflareは+3順位                  | 低〜中                   |
| AI生成比率の中央値は頭打ちになり、設問の関心が質に移る | 既に58.4%が75%以上と回答。上限100%に近い                 | 中〜高                   |
| Denoの存在感はさらに薄れる                             | 7.8%、公式コメント、Cloudflareへの合流                   | 中                       |

### 今回確認できず、追うべき情報

- 2026年版のTypeScript利用割合（TS only / mixed / JS only）。
- 各ツールの個別の認知度・関心の値と、前年からの変化（公式グラフ内）。
- 日本の回答者（71人）の傾向。公式ページに国別集計があるかは未確認。
- 同じDevographicsの姉妹調査（State of CSS、State of HTMLなど）。AI利用やWeb標準の動きを補える。

出典: [公式トップ](https://2026.stateofjs.com/en-US/)、[Conclusion](https://2026.stateofjs.com/en-US/conclusion/)、本レポートの各セクション。

## 参照元リンク

2026年12月21日時点で確認した。「本文取得」はページを開いて読んだもの、「検索結果」は検索結果の抽粋だけで確認したもの。

### 公式（State of JavaScript 2026）

| ページ                                                                                   | 使った内容                                                     | 確認     |
| ---------------------------------------------------------------------------------------- | -------------------------------------------------------------- | -------- |
| [トップ](https://2026.stateofjs.com/en-US/)                                              | 回答者数、期間、序文の要旨、セクション一覧                     | 本文取得 |
| [About](https://2026.stateofjs.com/en-US/about/)                                         | 調査期間、2,627件、結果公開日（12/15）                         | 検索結果 |
| [Features](https://2026.stateofjs.com/en-US/features/)                                   | 注目提案、欠けている機能、言語・APIの悩み、リーディングリスト  | 本文取得 |
| [Libraries](https://2026.stateofjs.com/en-US/libraries/)                                 | 利用経験表、満足度ティア、好意度指数                           | 本文取得 |
| [Front-end Frameworks](https://2026.stateofjs.com/en-US/libraries/front-end-frameworks/) | 使用数、満足度、悩み                                           | 本文取得 |
| [Meta-Frameworks](https://2026.stateofjs.com/en-US/libraries/meta-frameworks/)           | コメント、悩み、使用数                                         | 本文取得 |
| [Back-end Frameworks](https://2026.stateofjs.com/en-US/libraries/back-end-frameworks/)   | コメント、悩み、使用数                                         | 本文取得 |
| [Testing](https://2026.stateofjs.com/en-US/libraries/testing/)                           | コメント、悩み、使用数                                         | 本文取得 |
| [Build Tools](https://2026.stateofjs.com/en-US/libraries/build-tools/)                   | コメント、悩み、満足度平均                                     | 本文取得 |
| [Other Tools](https://2026.stateofjs.com/en-US/other-tools/)                             | エディタ、ホスティング、ランタイム、ユーティリティ、ライブラリ | 本文取得 |
| [AI](https://2026.stateofjs.com/en-US/ai-usage/)                                         | AIツール、生成比率、影響評価                                   | 本文取得 |
| [Awards](https://2026.stateofjs.com/en-US/awards/)                                       | 4部門の受賞技術                                                | 本文取得 |
| [Demographics](https://2026.stateofjs.com/en-US/demographics/)                           | 回答者属性                                                     | 本文取得 |
| [Conclusion](https://2026.stateofjs.com/en-US/conclusion/)                               | 主催者の結論                                                   | 本文取得 |

### ニュース・解説

| 記事                                                                                                          | 使った内容                                                       | 確認     |
| ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | -------- |
| [Publickey: State of JavaScript 2026発表](https://www.publickey1.jp/blog/26/state_of_java_script_2026ai.html) | 国別比率、各カテゴリの順位と整数利用率、ホスティング、筆者の見解 | 本文取得 |
| [JavaScript Weekly #815](https://javascriptweekly.com/issues/815)                                             | ハイライト（Vite、AI、Zed、Next.js）                             | 本文取得 |

### 前年版（2025年）の参照

| 記事                                                                                          | 使った内容                                 | 確認     |
| --------------------------------------------------------------------------------------------- | ------------------------------------------ | -------- |
| [InfoQ: State of JavaScript 2025](https://www.infoq.com/news/2026/03/state-of-js-survey-2025) | TypeScript割合、利用率、AIツールの前年値   | 本文取得 |
| [@IT: State of JavaScript 2025](https://atmarkit.itmedia.co.jp/ait/spv/2603/11/news053.html)  | 回答者数、アワード、欠けている機能の前年値 | 本文取得 |

### 買収・企業動向（分析用）

| 記事                                                                                                                                                                              | 使った内容                                        | 確認     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- | -------- |
| [Cloudflareプレスリリース（Astro）](https://www.cloudflare.com/press/press-releases/2026/cloudflare-acquires-astro-to-accelerate-the-future-of-high-performance-web-development/) | 2026年1月16日のAstroチームの買収発表              | 検索結果 |
| [The New Stack: VoidZero](https://thenewstack.io/cloudflare-voidzero-acquisition-vite/)                                                                                           | 2026年6月のVoidZeroの買収（aqui-hire）            | 検索結果 |
| [The New Stack: Deno](https://thenewstack.io/cloudflare-acquires-deno-ryan-dahl/)                                                                                                 | 2026年10月9日のDenoチームの合流                   | 検索結果 |
| [ITPro: VoidZero](https://www.itpro.com/business/acquisition/cloudflare-snaps-up-voidzero-to-expand-ai-native-developer-tools)                                                    | VoidZeroのツール群（Vite、Vitest、Rolldown、Oxc） | 検索結果 |
| [Dealroom: VoidZero](https://dealroom.co/news/133778-cloudflare-acquires-voidzero-the-company-behind-vite-to-power-the-agenti/)                                                   | OSS・ベンダー中立の維持という説明                 | 検索結果 |

公式ページの抽出は自動処理で、グラフ内の値は含まれない。重要な数値は公式サイトで再確認してほしい。
