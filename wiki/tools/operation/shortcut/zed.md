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
