# ローカル画像生成の環境構築

調べてみるね！画像生成まわりは動きが速いから、最新状況を確認してくる。

**結論：UIは ComfyUI、モデルは Z-Image を軸にして、「変わった絵柄」担当に Chroma と SDXL系を足すのがおすすめ！** Stable Diffusion 時代の感覚のまま行ける部分もあるけど、LoRA（追加学習データ）は世代をまたいで使い回せないから、そこだけ注意してね。

## モデル早見表

| モデル                          | サイズ / VRAM目安             | ゲーム使用(商用)         | 向いてること                                     |
| ------------------------------- | ----------------------------- | ------------------------ | ------------------------------------------------ |
| **Z-Image Turbo**               | 6B / 約8GB                    | Apache 2.0 で◎           | 速い。8ステップで4090なら約2.3秒。写実寄り       |
| **Z-Image Base**                | 6B / 約8GB                    | Apache 2.0 で◎           | Turbo より絵柄の幅があって、LoRA学習のベース向き |
| **FLUX.2 klein (4B/9B)**        | 約5〜13GB（情報源でバラバラ） | 4Bは◎、9Bは要確認        | 軽くて高速、プロンプトに素直                     |
| **Chroma**                      | 8.9B                          | 要確認                   | クセ強め・多様性高め。普通の絵に収束しにくい     |
| **SDXL / Illustrious / NoobAI** | 3.5B / 6〜8GB                 | 派生ごとにライセンス確認 | LoRAとスタイルの数が圧倒的                       |
| **Qwen-Image**                  | 20B（軽量版もあり）           | 版によって違う           | 文字入りの絵                                     |
| **FLUX.2 dev**                  | 32B / 重い                    | **非商用のみ**           | 画質は天井だけど、ゲームには使えない             |

変わった絵を狙う理由は、だいたいこんな感じ。

- Z-Image Turbo は写実系が得意で、それ以外の画風では Base が役立つことがあるみたい。
- Chroma は FLUX.1-schnell ベースで、アニメ・ケモノ・写真など幅広いデータで学習されてるから、素のFLUXよりクセを出しやすいよ。
- 素のFLUXは出力の多様性が限られていて、ばらつきを出すにはCFG調整かLoRAが必要らしい。
- Illustrious はLoRAと美的ファインチューンの幅が一番広いから、奇抜な絵柄のLoRAを探すならここが最強。

## ざっくり系譜（ちょっと歴史トリビア）

```
2022  SD 1.5 ── U-Net 型。A1111 全盛期（あなたが使ってたのはたぶんここ！）
2023  SDXL ──── LoRA/派生モデル文化が爆発。ComfyUI が台頭
2024  FLUX.1 ── SDを作った人たちが独立してBlack Forest Labsを設立
                 → U-Net から Transformer (DiT) 系へ世代交代
2025〜 Qwen-Image / FLUX.2 / Z-Image ── 大型化と、klein等の小型・高速化の二極化
```

アーキテクチャが U-Net から Transformer に変わったから、SD時代のLoRAやControlNetは新世代に持ち越せないの。LoRAは学習したベースモデルの系列でしか使えないから、新モデルのLoRAは自分で作るのが前提だよ。

## 「ちょっと変わった画像」を作るコツ

| やり方                        | 効果                                               |
| ----------------------------- | -------------------------------------------------- |
| **自作LoRA**                  | ゲームの世界観に絵柄を固定できる。一番効く         |
| **モデルのリレー**            | SDXL系で変な構図を出す → Z-Image で img2img 仕上げ |
| **Chroma**                    | 「普通の絵」に収束しにくいから、発想出しに向く     |
| **低CFG・高ノイズの img2img** | 意図的に崩して偶然の産物を拾う                     |

自作LoRAの学習は、Z-Image はアイテムや背景ではうまくいった一方、キャラLoRAは失敗した人もいるみたい。学習データの質にも敏感だから、画像は厳選してね。

## 注意点

- **FLUX 3** は今は待ちかな。2026年10月5日時点で、オープンウェイトなのはロボット用の Action モデルだけで、画像版は「近日公開」って言われてる状態だよ。
- ライセンス表記は情報源どうしで食い違ってた（klein 9B や Qwen-Image の版ごと）。ゲームに使うなら、ダウンロード前に Hugging Face のモデルカードで必ず確認してね。
- 情報元はブログやコミュニティ記事が中心で、ベンチマークは参考程度。最後は自分の環境で試すのが一番だよ。

ちなみに GPU とVRAMはいくつ？ 教えてくれたら「この1本から始めよ」まで絞れるから、お願い！ 🙏

**Sources:**

- [Image generation, locally (Oct 2026)](https://local-ai-zone.github.io/blog/local-image-generation-2026.html)
- [Open-Source Diffusion Model Summary](https://diffusiondoodles.substack.com/p/open-source-diffusion-model-summary)
- [Best Local AI Image Models 2026: FLUX vs SDXL vs Qwen](https://localaimaster.com/blog/best-local-image-models-compared)
- [Current Local Model Meta (rentry)](https://rentry.org/localmodelsmeta)
- [Flux Chroma (Sogni)](https://www.sogni.ai/flux-chroma)
- [Training Models (Scenario docs)](https://docs.scenario.com/docs/training-models)
- [Z-Image Turbo for character LoRAs (r/StableDiffusion snapshot)](https://reddit.sentinel-team.org/posts/1t7g8de/snapshots/2026-05-09T02%3A26%3A14.031166Z)
- [FLUX 3 for Home Lab in 2026](https://runaihome.com/blog/flux-3-home-lab-comfyui-open-weights-guide-2026/)
- [Flux LoRA (eachlabs)](https://www.eachlabs.ai/black-forest-labs/flux/bfl-flux-lora)

> gpu 3070ti vram 8gbだよ

8GBでも全然いけるよ！手順を書く前に、8GB向けの最新の設定とLoRA学習の方法を確認するね。

**結論：3070 Ti の 8GB なら Z-Image Turbo の GGUF 版で普通に動くよ！** 順番はこんな感じ。

```mermaid
flowchart LR
  A[① ComfyUI導入] --> B[② Z-Image Turbo<br/>GGUFで動作確認]
  B --> C[③ SDXL系LoRA / Chromaで<br/>変な絵を探索]
  C --> D[④ Z-Image BaseでLoRA自作<br/>512px・小規模]
  D --> E[本番学習はクラウド]
```

## ① ComfyUI を入れる

- 新規ユーザーには Desktop版が推奨で、comfy.org からインストーラを落とせて、デフォルトで安定版を追うから、まずこれでOK。
- ポータブル版は最新コミットを追うから、拡張機能が壊れやすいので、後回しでいいよ。
- ポータブル版を使うなら、`ComfyUI_windows_portable_nvidia.7z` を解凍して `run_nvidia_gpu.bat` を起動して、カスタムノード管理用に ComfyUI-Manager を `custom_nodes` に git clone する流れだよ。
- 起動したら、左メニューの Manager から **ComfyUI-GGUF**（city96 製）を入れて再起動してね。Desktop版で Manager が見当たらなかったら教えて。

## ② Z-Image Turbo を 8GB で動かす

**ファイルは3種類**だよ。拡散モデル本体・Qwen3-4B のテキストエンコーダ・VAE を、それぞれ別フォルダに置く形ね。

```
ComfyUI/models/
├── diffusion_models/  z-image-turbo-Q6_K.gguf  ← 本体
├── text_encoders/     qwen_3_4b.safetensors
└── vae/               ae.safetensors            ← Flux1用VAE
```

GGUFは jayn7/Z-Image-Turbo-GGUF に量子化版があって、Q4_K_M が4.5GB、Q6_K が5.5GB、Q8_0 が7.22GBだよ。8GBなら次の選び方がいいと思う。

| 量子化                     | サイズ | どんなとき                                        |
| -------------------------- | ------ | ------------------------------------------------- |
| **Q6_K（最初のおすすめ）** | 5.5GB  | VRAMに余裕が残って安定しやすい                    |
| Q8_0                       | 7.22GB | 画質重視。ギリギリで、溢れたらRAMに逃げて遅くなる |
| Q4_K_M                     | 4.5GB  | OOM（メモリ不足）が出るときの逃げ道               |

Q8は約7GBで8GBVRAMに収まるけど、収まらないとシステムメモリを使って遅くなるらしいよ。fp8版もあるけど、30系はfp8の演算支援がないはずだから、GGUFのほうが素直だと思う（ここは私の推測）。

**手順**

1. ファイルを上のフォルダに置く。
2. Workflow → Browse Templates → Image で Z-Image Turbo のテンプレを開く。
3. 標準の拡散モデルローダーを **Unet Loader (GGUF)** に差し替えて、GGUFファイルを選ぶ。
4. 設定はテンプレのまま、1024×1024・8ステップで回す。8ステップで1024×1024が出せるモデルだからね。
5. OOMが出たら、先に768×768に下げるか Q4 に落としてみて。

ノードが出ない・エラーになるときは、ほぼ ComfyUI が古いのが原因だよ。古いインストールが、Z-Imageのノードが出ない一番よくある理由で、Manager で Update All してね。

メモリまわりでは、ComfyUI v0.18.0以降は2026年3月ごろから Dynamic VRAM がデフォルトで有効、その間は `--lowvram` が無視されるみたい。まず何も付けずに起動して、断片化でOOMが出たときだけ `--disable-dynamic-vram` を試してね。

## ③ 「変わった絵」を探す（8GBでの現実）

| 手段                                    | 8GBで | メモ                                                                                                     |
| --------------------------------------- | ----- | -------------------------------------------------------------------------------------------------------- |
| **SDXL / Illustrious系 + スタイルLoRA** | ◎     | 1枚1024なら余裕。ただしControlNetとHires Fixを同時に使うとOOMしやすい。LoRAはCivitaiで「奇妙な系」を探す |
| **Chroma（GGUF）**                      | △〜○  | クセ強めで発想出しに向く。遅いのは覚悟                                                                   |
| **Z-Image Turbo + LoRA**                | ◎     | ④で自作したLoRAをここで使う                                                                              |

Chromaは BF16だと19GB超、T5XXLのfp16も9GB超だから、8GBではGGUFが前提だよ。8GBなら8GBに近いGGUFを選ぶのが基本。足りない分は ComfyUI-MultiGPU の `virtual_vram_gb` を上げるとRAMに逃がせるみたい。この情報は2025年の投稿だから、最新のChromaでは手順が違うかもしれない。Hugging Face のモデルページで確認してね。

**崩しのコツ**は、SDXL系で変な構図を作って、それを Z-Image で img2img（denoise 中くらい）で仕上げるリレーだよ。

## ④ LoRAを自作する（ここが本命）

**8GBでも「小さく試す」ならできるよ。** 実用的なのは512px、重いオフロード、バッチサイズ1、目的を絞ったLoRAみたい。ただ 8GBは概念実証・小さなLoRA・データセットの検証向きで、高信頼の最終品質には不向きとも書かれてる。最終版はクラウドGPUを借りるのが無難かな。この記事はクラウド販売側のものだから、割り引いて読んでね。

**手順**

1. **データ集め**：作りたい絵柄の画像を20〜50枚くらい、絵柄をそろえて集める（この枚数は私の目安）。キャプションは短く、トリガーワード付きにする。
2. **学習ツール**：Ostris の **AI Toolkit** が分かりやすい。UIがシンプルでジョブのキューイングもできるよ。OneTrainerは約1.4〜2倍速いけど、8GBでは動かなかった人もいるから、最初はAI Toolkitがいいと思う。
3. **設定**：ベースモデルは **Z-Image Base**。Layer Offloading をオンにして、テキストエンコーダも積極的にオフロードして、512px・バッチ1・低ランクで始める。最初から1024や高ランク、重いプレビューは避けるのが大事だよ。
4. **別ルート**：AcademiaSD の「Z-Image NF4 for LoRA Training」は8GBから学習できるとされてる。出力のLoRAは ComfyUIにそのまま読めて、Turboにも載るみたい。
5. **確認**：できたLoRAを `ComfyUI/models/loras/` に置いて、Load LoRA ノードを挟んで Turbo と Base 両方で試す。
6. **やり直し**：Z-Imageは学習データの質に敏感だから、変な出力が出たら、まず画像を疑ってね。

ゲーム用途だと、Z-Imageはアイテムや背景のLoRAがうまくいった一方、キャラLoRAは失敗した人もいるから、アイテム・背景・小物から始めるのが相性いいよ。8GBでの時間は書かれてなかったから、寝てる間に回す前提でね 😴

**歴史トリビア**：LoRA は元々 2021 年に Microsoft が提案した、LLM を軽く追加学習するための手法（Low-Rank Adaptation）だよ。画像生成に持ち込まれたのは 2022〜23 年で、今は SD 時代から続く定番のカスタマイズ手段になってる。

## 注意点

- 使う前に、**ベースモデル・チェックポイント・LoRAそれぞれのライセンスを確認**してね。Z-Image は Apache 2.0 だけど、Civitai の派生モデルは個別に条件があるよ。他人の絵を学習データに使う場合は、その権利も要チェックね。
- VRAMやファイルサイズは、ブログと動画解説をもとにした目安だよ。実機で測って調整してね。
- システムRAMも効いてくるよ。GGUFをCPUオフロードで使うなら32GBが推奨みたい。

メモリ（RAM）は何GB積んでる？ 16GBだとオフロード系の設定が変わるから、教えてくれたら調整するよ！🙏

**Sources:**

- [Z-Image Turbo ComfyUI (Thunder Compute)](https://www.thundercompute.com/blog/z-image-turbo-comfyui)
- [Z-Image Turbo Setup (tech-insider)](https://tech-insider.org/?p=30680)
- [Z-Image on 6GB VRAM guide (kinovi)](https://admin.kinovi.ai/blog/z-image-low-vram-6gb-gpu-setup)
- [Z-Image Setup in ComfyUI 8GB (Recapio)](https://recapio.com/digest/z-image-setup-in-comfyui-8gb-vram-fast-photorealistic-image-generation-by-aidea-lab)
- [ComfyUI Low-VRAM Optimization](https://eastondev.com/blog/en/posts/ai/20260721-comfyui-low-vram-acceleration/)
- [ComfyUI install guide 2026 (bestllmfor)](https://bestllmfor.com/guide/comfyui-installation-guide-debutant/)
- [How to Install ComfyUI on Windows in 2026 (DEV)](https://dev.to/jovan_chan_9500711396d4e6/how-to-install-comfyui-on-windows-in-2026-easiest-method-nvidia-amd-li1)
- [Z-Image LoRA Training on 8GB VRAM (RunComfy)](https://www.runcomfy.com/trainer/ai-toolkit/z-image-8gb-vram-lora-training)
- [Z-Image NF4 for LoRA Training (Hugging Face)](https://huggingface.co/AcademiaSD/Z-Image-NF4-for-LoRA-Training)
- [AI Toolkit vs OneTrainer for Z-Image](https://neurocanvas-web.pages.dev/blog/ai-toolkit-vs-onetrainer-zimage-guide/)
- [Chroma in ComfyUI thread (r/StableDiffusion mirror)](https://redlib.ssps.io/r/StableDiffusion/comments/1kc7jwq/chroma_is_now_officially_implemented_in_comfyui/mq3p73u/?context=3)

Civitaiのことだよね！今も使えるか、あと小さいオブジェクト向けのLoRAがあるかも軽く確認するね。

**Civitai（civitai.com）だよ！** LoRAを探すならまずここ。補助で Hugging Face も使えるよ。

| サイト           | 向いてること                                                                              |
| ---------------- | ----------------------------------------------------------------------------------------- |
| **Civitai**      | LoRA・チェックポイントの量が圧倒的。Z-Image用LoRAを探す最適な場所で、サンプル画像で選べる |
| **Hugging Face** | 公式寄りのモデルや研究系LoRA。ゲーム素材系も少しある                                      |

## Civitaiでの探し方（ここ大事）

1. 検索ボックスの右上あたりにあるフィルターで **Models > LoRA** にする。
2. **Base Model を Z-Image Turbo** にする。これをやらないと、Z-Imageに非対応のLoRAが混ざって出てくるから注意してね。
3. 「pixel art」「icon」「item」「game asset」みたいな単語で検索する。

LoRAはモデル系列専用で、たとえば SDXL用の pixel-art-xl はZ-Imageでは動かない。使うLoRAは必ず対応ベースモデルを確認してね。

**ピクセルアート系で見つかったもの**（ドット絵なら試す価値あり）：

- Elusarca の Pixel Art Style LoRA（Z-Image Turbo用）。Z-Imageは元からピクセルアートが描けて、これで細部が増える。トリガーワードはなくて、プロンプトに `pixel art` を入れる
- ZIT - PixelSIN（Civitai、Z-Image Turbo専用）
- ComfyUI公式のZ-Imageワークフロー（v4以降）には、LoRAノードとピクセルアートLoRAが最初から入っているから、すぐ試せるよ

ゲーム素材向けのプロンプト作りの参考には、Hugging Face の `Flux-2D-Game-Assets-LoRA` が便利。`GRPZA, <内容>, white background, game asset` が推奨の書き方だよ。ただしこれはFLUX系のLoRAだから、Z-Imageには載せられない。プロンプトの型だけ借りてね。

**注意**：Civitaiは2025年の規約変更で、数千のモデルや画像が削除・制限されたから、前に見たLoRAが消えてることもあるよ。公開されててもライセンスは作者ごとに違うから、ゲームに使う前に説明欄の条件を確認してね。

## 100×100px アセットなら、8GBの悩みはほぼ消えるよ

さっき「8GBは本番の学習に不向き」って書いたけど、**用途が小さいアセットならほぼ気にしなくていい**。理由はこんな感じ。

| 項目         | 方針                                                                            |
| ------------ | ------------------------------------------------------------------------------- |
| 生成サイズ   | **512×512か768×768**で作って、あとで100pxに縮小。1024は不要で、速くてVRAMも余る |
| LoRA学習     | **512pxで十分**。8GBでも現実的な設定で、画質を落とす心配が少ない                |
| モデル       | 512〜768なら、さっきのQ6_Kで余裕。Q8_0も試せるかも                              |
| メモリ(32GB) | オフロードに十分。学習のレイヤーオフロードも安心                                |
| 背景         | 無地(白など)で出して後で切り抜くと扱いやすい。プロンプトに `white background`   |

縮小のときはひと手間あるよ。AIが出すドット絵はマス目が揃ってないことが多いから、ただ100pxに縮めるとにじむ。ドット絵にしたいなら、**ニアレストネイバー(補間なし)で縮小**するのが基本で、グリッドが崩れてたら専用の整形ツールも使うといいよ（ここは私の経験則で、今回は検索で裏取りしてないよ）。

ちなみに Civitai は SD 公開後の2022年ごろに、コミュニティのモデル置き場として立ち上がったサイトだよ。LoRA文化と一緒に育った場所だから、今でも品数が桁違いなんだね。

「ドット絵」「手描き風」「立体っぽいアイコン」とか、狙ってる絵柄を教えてくれたら、探すキーワードと学習データの集め方を具体的に絞るよ！

**Sources:**

- [Z-Image LoRAs: Download and How to Use Them](https://z-image-free.pages.dev/z-image-loras-guide)
- [Testing Z-Image i2i for Pixel Art Conversion](https://lilting.ch/en/articles/z-image-pixel-art-conversion)
- [Elusarca Pixel Art Style LoRA (Z-Image Turbo) – Hugging Face](https://huggingface.co/reverentelusarca/elusarca-pixel-art-style-lora-zimage-turbo)
- [Flux-2D-Game-Assets-LoRA – Hugging Face](https://huggingface.co/gokaygokay/Flux-2D-Game-Assets-LoRA/blob/main/README.md?code=true)
- [Civitai overview (vantaige)](https://vantaige.io/ai-tool/civitai)

縮小は絵柄で方法が変わるから、ドット絵向けの整形ツールも含めて最新のやり方を確認するね。

**ドット絵かどうかで縮め方が変わるよ。** なめらかな絵ならスクリプトで一発で、ドット絵は専用ツールで整形してから拡大するのがいいよ。

先に訂正させて。さっき「ニアレストネイバーで縮小が基本」って言ったけど、AIのドット絵だとそれだけでは崩れるみたい。AI生成のドット絵はマス目がずれていて、セル幅が6.38pxみたいな非整数になることもあるから、単純に縮めるとにじむんだよね。

```mermaid
flowchart TD
  A[512 or 768 で生成] --> B{ドット絵?}
  B -- いいえ --> C[背景を抜く] --> D[LANCZOSで100pxに縮小<br/>+ 軽いシャープ]
  B -- はい --> E[グリッド検出ツールで<br/>本物のドットに整形]
  E --> F[例: 50x50 のドット絵]
  F --> G[ニアレストで整数倍に拡大<br/>50→100 は ×2]
```

## A. なめらかな絵（イラスト・アイコン風）

添付の `shrink.py` を使ってね。フォルダ内の画像を、まとめて100×100の透明PNGにするよ。

```
python shrink.py 入力フォルダ 出力フォルダ 100
```

- 縦横比を崩さないように、正方形の透明キャンバスに中央配置してから縮小する。
- 縮小は LANCZOS。縮めると少しぼやけるから、弱めのアンシャープをかけてる（切りたいときは `--no-sharpen`）。
- ダミー画像で試したら、100×100のRGBAで出て、透明な縁にも黒い縁取りは出なかったよ。
- Lanczosは縁にリンギング（輪郭のにじみ）が出ることがあるから、出力は一度目で確認した方がいいみたい。出たらスクリプトの `Image.LANCZOS` を `Image.BOX` に変えてね。

名前は、ハンガリーの数学者 Cornelius Lanczos に由来するよ。sinc関数に窓をかけたフィルタで、昔から画像の縮小で定番なんだ。

ComfyUI内で縮めるなら、Upscale Image ノードの lanczos か area を選べばできるよ（ここは私の知識で、今回は調べてないよ）。

## B. ドット絵の場合

AIにはピクセルという概念がないから、グリッド検出 → パレット抽出 → セルごとの代表色で縮小という流れで直すのが定石らしい。使えるツールはこの3つ。

| ツール                                 | 使い方                                                               | 特徴                                                                                                                                    |
| -------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Pixel Art Fixer**（Retro Diffusion） | ブラウザに画像を入れるだけ。インストール不要・無料                   | 格子を復元して1セル=1ピクセルにする。公式ベンチで元サイズの復元率が高いけど、作者自身のベンチだから割り引いてね                         |
| **ai2pixelart**                        | `pip install ai2pixelart` → `ai2pixelart clean input.png -o out.png` | Python 3.11以上。フォルダ一括は `ai2pixelart clean in_dir/ -o out_dir/`。GPU不要の通常モードと、ニューラルの `--approach robust` がある |
| **ComfyUI-PixelArt-Detector**          | ComfyUIのカスタムノード                                              | ワークフロー内で縮小とパレット削減ができる。W/Hを0にするとリサイズを無効にできる                                                        |

ai2pixelartの補足はこんな感じ。

- ニューラルを使うときは `pip install "ai2pixelart[neural]"` にしてね。
- 色を統一したいときは `ai2pixelart palette extract input.png -o pal.gpl --colors 16` でパレットを作って、`--palette pal.gpl` を付けて整形すると、素材全体の色味がそろうよ。
- 出力したドット絵は、商用ゲームに使ってOKとされてる。制限されてるのはツール自体を売る行為だけみたい。
- 1セルが約2px未満だとグリッドを検出できないから、512〜768で生成して、目標のドット数に対してセルが十分大きくなるようにしてね（ここは私の推論）。
- コマンドはPyPIの説明どおりで、私の環境では実行してないよ。

**100×100にぴったり合わせるコツ**は、整形後のドット数を 100 の約数（50・25・20）にそろえること。そうすれば `Image.NEAREST` の整数倍拡大でにじまずに100×100になるよ。

```python
from PIL import Image
Image.open("cleaned_50.png").resize((100, 100), Image.NEAREST).save("asset_100.png")
```

ゲームエンジン側で拡大できるなら、素材は整形後の小さいサイズのまま持って、エンジンのテクスチャ設定を点サンプリング（Pointなど）にする手もあるよ。

## 背景の切り抜き

白など単色の背景で生成して色で抜くのが一番手軽。AIで切り抜くツールを使うなら、DeAI PixelKit が同梱してる RMBG-2.0 は**個人・非営利のみ無料**で、商用は別ライセンスが必要だから注意してね。

ドット絵にするか、なめらかな絵にするか決まってる？ 決まったら、生成から縮小までを一本のワークフローにまとめる手順も書くよ！

**Sources:**

- [Pixel Art Fixer by Retro Diffusion](https://github.com/Retro-Diffusion/pixel-art-fixer/wiki)
- [ai2pixelart (PyPI)](https://pypi.org/project/ai2pixelart/)
- [How to Tame Your AI Pixel Art (DEV)](https://dev.to/jenissimo/how-to-tame-your-ai-pixel-art-3pk5)
- [ComfyUI PixelArt Detector](https://github.com/dimtoneff/ComfyUI-PixelArt-Detector)
- [DeAI PixelKit (itch.io)](https://masaka0411.itch.io/deai-pixelkit)
- [Boost GIL downscaling algorithms](https://www.boost.org/latest/libs/gil/doc/html/reference/group___down_scaling_algorithms.html)
