# 【Escape from Tarkov】ストーリーエンディング分岐

- [https://escapefromtarkov.fandom.com/wiki/Endings](https://escapefromtarkov.fandom.com/wiki/Endings)

| Ending   | Description                          |
| -------- | ------------------------------------ |
| Fallen   | The darkest outcome - fail to escape |
| Debtor   | Escape with debt to pay              |
| Survivor | Make it out alive                    |
| Savior   | The true ending - save everyone      |

## フローチャート

```mermaid
---
title: "ストーリーエンディング分岐 v1.7.7 - 原作: Callsign_Smokey (Kay08x)"
config:
  flowchart:
    wrappingWidth: 420
---
flowchart TD

  %% ===== スタート =====
  START["チャプター「Falling Skies」から進行"]:::chap
  RECOVER["ウッズの墜落機から<br/>装甲ケースを回収"]
  KEEP["ケースを自分で持っておく"]:::nr
  GIVE["ケースをプラパーに渡す"]:::nr
  TICKET1["チャプター「The Ticket」開始"]:::chap
  TICKET2["チャプター「The Ticket」開始"]:::chap

  %% ===== ケースを取り戻すルート =====
  subgraph LKS["プラパーに渡した場合"]
    LK1["ライトハウスで<br/>プラパーの弱みになる資料を見つける"]
    LK2["ライトキーパーへのアクセスを解放<br/>（To the Light クエストライン）"]
    LK3["ライトキーパーと話す<br/>（TerraGroupの青フォルダー3個を支払う）"]
    LK4["インターチェンジのULTRAモール前で<br/>黄色フレアを撃つ"]
    LK5["死なずに15体キル<br/>（1レイド）"]
    LK6["ライトキーパーからケースを受け取る<br/>（スペシャルスロットに入る）"]
  end

  %% ===== ケースを開ける =====
  HANDS["装甲ケースが手元にある"]
  OPEN["ケースを開ける<br/>（ラボで信号ジャマーを見つける）"]
  OPENED["ケース開封完了"]
  NOWORK["カーマンと協力しない"]:::nr
  WORK["カーマンと協力する"]:::nr

  %% ===== 生存者ルート =====
  SV_SWIPE["ショアラインの港の入口（インターホン）で<br/>キーカードを通す"]
  ACH_EASY["実績「楽な道」<br/>(Easy Way)"]:::ach
  SV_ASK["キーカードが使えなかった<br/>プラパーに助けを求める"]
  SV_300["プラパーにケースを渡していた場合<br/>要求は3億ルーブル"]
  SV_500["ケースを渡さなかった場合<br/>要求は5億ルーブル"]
  SPEED["72時間以内に達成:<br/>実績「俺はスピードだ」(I am Speed)"]:::ach
  KAPPA["72時間を超えたら:<br/>カッパセキュアコンテナの<br/>納品が必要"]:::nr

  %% ===== 72時間タスク =====
  subgraph T72["72時間の制限時間"]
    SV_T1["ラボでTerraGroupの<br/>報告書フォルダーを4個見つける"]
    SV_T2["データ入りUSBメモリを<br/>プラパーに渡す"]
    SV_T3["ストリートで50体キル<br/>（対象は何でもOK）"]
    SV_T4["PMCを4人キル<br/>（1レイドで、生還する）"]
  end

  %% ===== 生存者の脱出 =====
  SV_NOTE["プラパーから<br/>ターミナルの兵士宛てのメモをもらう"]
  SV_ESC["21:00〜06:00の間にショアラインへ<br/>タワーのインターホンに話してキーカードを通す<br/>武器を手に持たずにターミナルへ近づき<br/>脱出に挑戦"]:::esc
  SV_FAIL["脱出に失敗したら:<br/>プラパーから新しいメモを500万ルーブルで購入<br/>（リセットごとに2回まで）"]:::esc
  IMG_SURVIVOR["🖼️ 画像の仮置き<br/>生存者"]:::img
  END_SURVIVOR["生存者エンド<br/>(Survivor)"]:::goal

  %% ===== カーマン共通ルート =====
  K1["ラボでマスターキーカードと<br/>RFID装置を探す"]
  K2["キーカードは入手、装置はなし:<br/>メカニックと話す"]
  K3["メカニックに40ビットコイン支払う"]
  K4["メカニックの鍵で<br/>エレクトロニックの部屋に行き<br/>RFID装置を入手"]
  K5["装甲ケースのRFIDカードを<br/>有効化"]
  K6["ショアラインの港の入口（インターホン）で<br/>キーカードを通す"]
  HELP_SA["カーマンのTerraGroupの証拠探しを手伝う"]:::nr
  HELP_DE["カーマンのTerraGroupの証拠探しを手伝う"]:::nr
  NOHELP["カーマンの証拠探しを<br/>手伝わない"]:::nr

  %% ===== 任意の実績 =====
  MINOR["小さな証拠を36個すべて納品"]:::opt
  ACH_LITTLE["実績「ささやかな勝利」<br/>(Little Triumphs)"]:::opt

  %% ===== 救世主ルート =====
  SA_WARN["⚠️ 全チャプターで見つけた<br/>オーディオテープは全部聞いて<br/>メモは全部読むこと！"]:::warn
  SA_EV["重要な証拠を8個納品"]:::nr
  SA_INT["ハイドアウトで<br/>インテリジェンスセンターLv3を建設<br/>⚠️必須"]
  SA_FENCE["カーマンの信頼する仲介者<br/>（フェンス）から連絡が来る"]
  SA_REP["フェンスの信用度を4.0にする"]
  SA_PVE["ショアラインとインターチェンジで<br/>Scavを殺さずに<br/>1レイドでPMCを5人キル"]
  SA_PVP["ウッズとリザーブで<br/>Scavとの協力脱出を使う"]
  SA_BTR["BTRドライバーの信用度を0.4にする<br/>（The Price of Independence をクリア）"]
  SA_SOLAR["ハイドアウトで太陽光発電を建設<br/>⚠️必須"]
  SA_CRAFT["キーカードの最終クラフト"]
  SA_FALL["BTRの信用度で失敗（スキーヤー側につく）か<br/>重要な証拠を全部集められないと、<br/>カーマンの協力は打ち切り。<br/>生存者ルートに進むことになる"]:::info
  SA_ESC["21:00〜06:00の間にショアラインへ<br/>タワーのインターホンに話してキーカードを通す<br/>武器を手に持たずにターミナルへ近づき<br/>脱出に挑戦"]:::esc
  SA_FAIL["脱出に失敗したら:<br/>キーカードをもう一度クラフト<br/>（毎回ブランクRFIDカードが新しく必要）"]:::esc
  IMG_SAVIOR["🖼️ 画像の仮置き<br/>救世主"]:::img
  END_SAVIOR["救世主エンド<br/>(Savior)"]:::goal

  %% ===== 債務者ルート =====
  DE_INT["ハイドアウトで<br/>インテリジェンスセンターLv3を建設<br/>⚠️必須"]
  DE_EV["カーマンに重要な証拠を2個納品して<br/>協力をやめる"]:::nr
  ACH_UTURN["実績「Uターン」<br/>(U Turn)"]:::ach
  DE1["ライトキーパーへのアクセスを解放<br/>（Network Provider 1 が受注可能）"]
  DE2["ライトキーパーと話す"]
  DE3["地形偵察資料を集める<br/>（5マップで1個ずつ、計5個）"]
  DE4["資料入りの特別なUSBメモリを<br/>ライトキーパーに届ける"]
  DE5["ウッズでPMCを30人キルして<br/>PMCドッグタグを100枚納品"]
  DE6["各マークドルームで<br/>カルティストの護符を見つける"]
  DE7["護符を全部ライトハウスの島に置く<br/>ライトキーパーの島に鍵を隠す"]
  DE8["ライトキーパーから<br/>ターミナル用キーカードをもらう"]
  DE_ESC["21:00〜06:00の間にショアラインへ<br/>タワーのインターホンに話してキーカードを通す<br/>武器を手に持たずにターミナルへ近づき<br/>脱出に挑戦"]:::esc
  DE_FAIL["脱出に失敗したら:<br/>ライトキーパーの所へ行き<br/>青フォルダー1個で新しいキーカードと交換"]:::esc
  IMG_DEBTOR["🖼️ 画像の仮置き<br/>債務者"]:::img
  END_DEBTOR["債務者エンド<br/>(Debtor)"]:::goal

  %% ===== 堕落者ルート =====
  ACH_ENOUGH["実績「お遊びはここまでだ！」<br/>(Enough of your Games!)"]:::ach
  FA_TALK["プラパーと話す"]
  FA_GAVE["前にプラパーへケースを渡して<br/>ライトキーパーから取り戻した場合"]
  FA_KEPT["前にプラパーへ<br/>ケースを渡さなかった場合"]
  FA1["修理キットを40個納品<br/>耐久100%・FiR不要"]
  FA2["カッパ・シータ・イプシロンの<br/>どれかのセキュアコンテナを納品"]
  FA3["軍用部品を50個納品<br/>（Virtex、COFDMなど）FiR不要"]
  FA_CARGO["「危険な積荷のケース」を手に入れて<br/>プラパーに渡す"]
  FA_USD["100万ドルを納品"]
  ACH_BLOW["実績「爆発するかな」<br/>(Will it Blow)"]:::ach
  FA_USB["プラパーから<br/>ハッシュコード入りUSBをもらう"]
  FA_SOLAR["太陽光発電を建設 ⚠️必須"]
  FA_CRAFT["キーカードの最終クラフト"]
  FA_ESC["21:00〜06:00の間にショアラインへ<br/>タワーのインターホンに話してキーカードを通す<br/>武器を手に持たずにターミナルへ近づき<br/>脱出に挑戦"]:::esc
  FA_FAIL["脱出に失敗したら:<br/>キーカードをもう一度クラフト<br/>（毎回ブランクRFIDカードが新しく必要）"]:::esc
  IMG_FALLEN["🖼️ 画像の仮置き<br/>堕落者"]:::img
  END_FALLEN["堕落者エンド<br/>(Fallen)"]:::goal

  %% ===== 矢印 =====
  START-->RECOVER
  RECOVER==>KEEP
  RECOVER==>GIVE
  KEEP-->TICKET1
  TICKET1-->HANDS
  GIVE-->TICKET2
  TICKET2-->LK1-->LK2-->LK3-->LK4-->LK5-->LK6
  LK6-->HANDS
  HANDS-->OPEN-->OPENED
  OPENED==>NOWORK
  OPENED==>WORK

  NOWORK-->SV_SWIPE-->ACH_EASY-->SV_ASK
  SV_ASK-->SV_300
  SV_ASK-->SV_500
  SV_500-->SV_T1-->SV_T2-->SV_T3-->SV_T4-->SV_NOTE
  SV_300-->SV_NOTE
  SPEED-.->T72
  KAPPA-.->T72
  SV_NOTE-->SV_ESC-->SV_FAIL-->IMG_SURVIVOR-->END_SURVIVOR

  WORK-->K1-->K2-->K3-->K4-->K5-->K6
  K6==>HELP_SA
  K6==>HELP_DE
  K6==>NOHELP
  HELP_SA-.->|任意|MINOR
  HELP_DE-.->|任意|MINOR
  MINOR-.->ACH_LITTLE

  HELP_SA-->SA_WARN
  SA_WARN==>SA_EV
  SA_EV-->SA_INT-->SA_FENCE-->SA_REP
  SA_REP-->|PvE|SA_PVE
  SA_REP-->|PvP|SA_PVP
  SA_PVE-->SA_BTR
  SA_PVP-->SA_BTR
  SA_BTR-->SA_SOLAR-->SA_CRAFT-->SA_ESC-->SA_FAIL-->IMG_SAVIOR-->END_SAVIOR
  SA_EV-.->|失敗|SA_FALL
  SA_BTR-.->|失敗|SA_FALL
  SA_FALL-.->SV_ASK

  HELP_DE-->DE_INT
  DE_INT==>DE_EV
  DE_EV-->ACH_UTURN-->DE1-->DE2-->DE3-->DE4-->DE5-->DE6-->DE7-->DE8-->DE_ESC-->DE_FAIL-->IMG_DEBTOR-->END_DEBTOR

  NOHELP-->ACH_ENOUGH-->FA_TALK
  FA_TALK-->FA_GAVE
  FA_TALK-->FA_KEPT
  FA_GAVE-->FA_CARGO
  FA_KEPT-->FA1-->FA2-->FA3-->FA_CARGO
  FA_CARGO-->FA_USD-->ACH_BLOW-->FA_USB-->FA_SOLAR-->FA_CRAFT-->FA_ESC-->FA_FAIL-->IMG_FALLEN-->END_FALLEN

  classDef default fill:#ffffff,stroke:#555555,color:#000000
  classDef chap fill:#f9cb9c,stroke:#b45f06,color:#000000
  classDef nr fill:#f4918e,stroke:#aa0000,color:#000000,stroke-width:2px
  classDef ach fill:#a8d88a,stroke:#38761d,color:#000000
  classDef opt fill:#e6a0bd,stroke:#a64d79,color:#000000
  classDef esc fill:#ffe599,stroke:#bf9000,color:#000000
  classDef goal fill:#ffc20e,stroke:#7f6000,color:#000000,stroke-width:3px
  classDef warn fill:#ffffff,stroke:#cc0000,color:#cc0000
  classDef info fill:#d9d2e9,stroke:#674ea7,color:#000000
  classDef img fill:#eeeeee,stroke:#888888,color:#000000,stroke-dasharray:5 5
```
