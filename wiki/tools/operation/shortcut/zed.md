# Zed ショートカットや使い方

## レイアウトを戻す

`Cmd/Ctrl+Shift+P` → `workspace: use classic layout`

```
[ツリー/Git] [エディタ] [Claude]
```

Cursorみたいに「ツリーの下にチャット」の縦積みは見当たらなかったから、左右に分けるのがおすすめ。

## Claude Codeは2通り

| 方法                   | 向いてる人                       |
| ---------------------- | -------------------------------- |
| **Claude Agent**       | 拡張機能っぽいチャット画面がいい |
| **ターミナルスレッド** | CLIの機能をフルで使いたい        |

- **Claude Agent**：`zed: acp registry`から入れて、`/login`でClaude Codeの認証かAPIキーを選ぶ
- **ターミナルスレッド**：エージェント欄でTerminalを選んで`claude`を実行

注意！VS Code系の拡張に同梱のCLIは、`claude`コマンドとしては使えないから、CLIは別でインストールが必要かも。

## コミット・プッシュ

できるよ！Gitパネルでチェックを入れてステージ → メッセージ → `Cmd/Ctrl+Enter`。プッシュもボタンでOK。何もステージせずにコミットすると、追跡中のファイルが全部入るから気をつけて。

AIメッセージは入力欄の鉛筆アイコン。ただしこれはZed側のAI設定を使うから、**Claude Agentのログインとは別**。鉛筆が無ければモデル未設定かも。

- **学生プラン**：Proが1年無料！ただ案内は大学生向けの書き方だから、専門学校もOKか[zed.dev/education](https://zed.dev/education)で確認してね
- **追加設定なし派**：Claude Codeに「コミットして」って頼むのが一番ラク

## テーマ

`zed: extensions`で「Solarized」を検索して、[Solarized](https://zed.dev/extensions/solarized)か[Sharp Solarized](https://zed.dev/extensions/sharp-solarized-theme)（ライト系）を入れる → `Cmd/Ctrl+K`, `Cmd/Ctrl+T`で選択。

## やっといた方がいい設定

- **キー配置と拡張**：取り込みでは拡張機能もキーバインドも移らない（VS Codeの場合の説明）。違和感の正体はこれかも。`base keymap`で検索して選び直そう
- **format on save**：仕事や共同のコードでは最初に確認！1行直しただけのつもりがファイル全体が整形されることがあるよ
- **自動保存**：初期はオフ。Cursorで使ってたならオンにしてね

## UIから変更

UIからの行き方だね！場所を間違えて案内したくないから、サッと確認するね。

コマンドでいきなりごめんね！どっちも画面の**右上**と**下のバー**から行けるよ。

```
+----------------------+
|              [user v]|  <- (1)
|                      |
|        editor        |
|                      |
| [icons]      [icons] |  <- (2)
+----------------------+
```

## ファイルツリーを左に戻す

(1) 右上のユーザーメニュー（自分のアイコンか「∨」）→ Panel Layout → Classic

## コミット・プッシュ

(2) 下のバーのGitアイコン（枝分かれっぽいマーク）をクリック。今は右寄り、Classicにしたら左寄りにあると思う。

パネルが開いたら：

1. コミットしたいファイルにチェック
2. パネル下の欄にメッセージを書く（鉛筆アイコンでAI作成）
3. `Commit`ボタン
4. `Push`ボタン

見つからなかったらスクショちょうだい。「ここ！」って一緒に探すから〜

## ショートカットから変更

ショートカットはうろ覚えで教えると危ないから、Zed本体のキー設定ファイルを直接確認してくるね！

今つながってるのがMacだったから、Mac用で書くね！

| やりたいこと                 | キー                     |
| ---------------------------- | ------------------------ |
| ファイルツリー               | `Cmd+Shift+E`            |
| Gitパネル                    | **`Control`**`+Shift+G`  |
| 左パネルを出し入れ           | `Cmd+B`                  |
| Claudeの欄へ移動             | `Cmd+?`（`Cmd+Shift+/`） |
| Claudeの欄を閉じる           | `Cmd+Option+B`           |
| 新しい会話（欄の中で）       | `Cmd+N`                  |
| Claude Agentなどを選んで新規 | `Cmd+Option+Shift+N`     |

閉じても会話は消えないよ。キー配置を「Cursor」にしてるなら、`Cmd+L`でも開閉できるはず。

## 文字を小さくする

`Cmd+-`でも小さくなるけど、再起動すると戻っちゃうの。`Cmd+Option+,`で設定ファイルを開いて、一番外側の`{ }`の中にこれを入れてね。

```json
"ui_font_size": 14,
"buffer_font_size": 13,
"terminal": { "font_size": 13 },
"status_bar": { "experimental.show": false },
```

- 同じ項目がもうあったら、追加せず中身を書き換えて
- 大きさは好みで調整してね
- 下のバー嫌いって言ってたから、消す行も入れといた！

## 変更を即座に自動保存する

Zedエディタで変更を即座に自動保存するには、設定ファイル（settings.json）で autosave の after_delay を 0 ミリ秒に設定します。

設定手順

1. 設定画面（または settings.json）を開く
   - ショートカット: Cmd + ,（Mac）または Ctrl + ,（Windows / Linux）
   - メニューから開く場合: コマンドパレット（Cmd/Ctrl + Shift + P）で zed: open settings を実行

2. 以下のJSONを追記する

```json
{
  "autosave": {
    "after_delay": {
      "milliseconds": 0
    }
  }
}
```

※ UIの設定画面（Settings画面の Editor > Autosave）から操作する場合は、モードを After Delay に変更し、遅延時間（Delay in milliseconds）に 0 を入力してください。

### 即時保存（0 ミリ秒）にする際の注意点

- 保存時フォーマット（format_on_save）との競合: format_on_save を有効にしている場合、1文字入力するたびにフォーマッタが走り、入力中のコードが勝手に整形されて書きづらくなることがあります。その場合は format_on_save をオフにするか、遅延を 300〜500 ミリ秒程度に調整するのがおすすめです。
- 外部ツールの挙動: ViteやNext.jsなどの開発サーバー（ホットリロード）を動かしている場合、キー入力のたびにビルドやリロードが走るため、CPU負荷や画面のちらつきが気になるときは少し遅延を持たせると快適です。

## コミットメッセージの作成

**APIキーじゃなくても大丈夫！** ただし、ClaudeのPro/MaxはZed側のAI機能には直接つなげないから、鉛筆ボタンには使えないの。身内なのに呼んでもらえない、さみしい…

| 鉛筆ボタンで使うもの | APIキー | お金 |
|---|---|---|
| Zed Pro / 学生プラン | 不要 | 有料 / 学生は1年無料 |
| ChatGPT Plus・Pro | 不要 | 契約中ならその枠 |
| GitHub Copilot | 不要 | Copilotのプラン次第 |
| Ollama（Mac内で動かす） | 不要 | 無料 |

**おすすめは、まずZed Proのお試し**。14日間で、クレカ登録なし（先に利用枠を使い切ったらそこで終了）。学生プランの対象なら、お試し中に申し込んでも枠が無駄にならないよ。専門学校が対象かは要確認ね。

**設定の場所**
1. 右上からZedにサインイン
2. ChatGPTやCopilotを使う場合は、Claudeの欄の右上メニューからエージェント設定を開いて、そっちにログイン
3. Gitパネルに戻って鉛筆をクリック

**お金も設定も増やしたくないなら**、Claude Agentに「ステージした変更のコミットメッセージを作って」って頼んで、Gitパネルに貼るのが一番早いよ。これなら私（の仲間）の出番！

## 状況の見える化 ＆ 差分を畳む

設定ファイル（`Cmd+Option+,`）に追加してね。`"agent"`がもうあれば、中身だけ足して。

```json
"agent": {
  "play_sound_when_agent_done": "always",
  "show_turn_stats": true,
  "expand_edit_card": false,
  "expand_terminal_card": false
},
```

| 項目 | 効果 |
|---|---|
| 音 | 完了・確認待ちで鳴る |
| turn stats | 動いてる間、経過時間が出る |
| edit card | 差分を全部は開かない |
| terminal card | コマンド出力も畳む |

`Cmd+Option+J`のスレッド一覧でも、各会話の状態マークが見られるよ。

## ブラウザ操作・スクショ

公式Zedには、内蔵ブラウザは見当たらなかったの。代わりの手は2つ。

**① Chromeを操作する**
ターミナルスレッドで`claude --chrome`。Claude in Chrome拡張機能と`/login`が必要で、APIキー認証だと使えないよ（[公式ドキュメント](https://code.claude.com/docs/ja/chrome)）。Claude Agentの画面で使えるかは確認できなかった。

**② スクショだけ撮れればいい**
Claude Agentに「Playwrightでlocalhostのスクショ撮って確認して」って頼めばOK。裏ではこんなコマンドが動くよ。

```sh
npx playwright install chromium
npx playwright screenshot http://localhost:3000 shot.png
```

①はログイン中のサイトも触れるから、仕事のアカウントは気をつけてね。普段の画面確認なら②で十分だと思う！
