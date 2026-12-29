# 01 Valorant 射撃場

## 前提条件

テンプレート: 一人称 / Arena Shooter

### テンプレに入ってるもの

| 欲しいもの                       | ある？       | どこ・中身                                                                                                                                                                                              |
| -------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 銃を拾う場所（スポナー的なもの） | **ある**     | プレイヤーが武器のピックアップ位置を歩いて通ると、グレネードランチャー、ピストル、ライフルを拾える。BPは `Content/Variant_Shooter/Blueprints/Pickups` にあるよ                                          |
| 銃のアセット                     | ある         | `Content/Weapons` フォルダに銃の種類ごとのアセットがある                                                                                                                                                |
| 銃を持って撃つ処理               | ある         | キャラ、プレイヤーコントローラー、ゲームモードは `Content/Variant_Shooter/Blueprints/FirstPerson`。撃つときは左クリックで発射体（Projectile）を生成して、当たった物理有効のアクターに衝撃を与える仕組み |
| 武器の切り替え                   | 不明         | ドキュメントに切り替えロジックの記述はないから、中を見て確認してね                                                                                                                                      |
| リスポーン付きのスポナー         | 不明         | ドキュメントに記述なし。Pickup BP の変数に「Respawn」系があるか見てね                                                                                                                                   |
| 敵AI、キル/デスUI                | あるけど不要 | AI は `Blueprints/AI`、UI は `Variant_Shooter/UI`                                                                                                                                                       |

銃の基底クラスの名前は、ドキュメントでは BPWeaponBase と書かれてるよ。
ただ綴りが `BP_WeaponBase` かもしれないから、Content Browser で検索して確かめてね。

### テンプレの中身の探し方

Pickup BP をダブルクリックして、Event ActorBeginOverlap を探す。
そこから先で呼んでるキャラ側の関数が「銃を持たせる処理」だよ。
迷ったら Ctrl+Shift+F（Find in Blueprints）で "Weapon" を検索してね。

### 射撃場に使うときの注意

- `Lvl_Shooter` は敵がいて撃ってくるから、**新しい空のレベル**で作ってね。
- 新しいレベルでキャラが出ない、または別のキャラになったら、World Settings の **GameMode Override** を確認してね。
- `BP_Bot` は、テンプレの敵（State Tree で動くAI）を流用せず、**自作の単純な Actor** がいいよ。AI が絡むと初心者にはややこしいの。

### アリーナシューター豆知識

アリーナシューターは、Quake III Arena や Unreal Tournament（どちらも1999年）が代表格だよ。マップ上の決まった場所に武器を置いて拾わせるのが伝統のスタイルなの。このジャンルは、ロケットランチャーみたいな Projectile 系と、レールガンみたいな Hitscan 系が混ざってるのが定番。だから Arena Shooter テンプレが Projectile なのも自然だし、VALORANT寄りに Hitscan へ寄せていくのも、ジャンル的にはよくある発展の仕方だよ。

まず新しいレベルに Pickup を置いて、拾って撃てるか試してみて！Pickup や弾 BP の中身で「これ何？」ってなったら、スクショ見せてね。いっしょに読むの、頼りにしてるよ！

### BP_ShooterPickupに触れたら銃を取り出す

| 見る所 | 正しい設定 |
| --- | --- |
| 操作してるキャラがテンプレのシューター用じゃない | World Settings の **GameMode Override** を見る。キャラは `Content/Variant_Shooter/Blueprints/FirstPerson` のものになってるはず。`Lvl_Shooter` と同じ GameMode を指定してね |

GameMode は「このレベルのルール」と「誰を操作するか」を決める係だよ。
ご先祖は Unreal Tournament（1999）の `GameInfo` で、Unreal の伝統的な考え方なの。
レベルごとの Override が、Project Settings のデフォルトより優先されるよ。

毎回 Override するのが面倒なら、`Project Settings → Maps & Modes → Default GameModes` を `BP_ShooterGameMode` にしておくといいよ。
新しいレベルでも最初から効くからね。

#### 次の一歩：弾が Apply Damage するか確認

| 順  | やること                                                                                                                        | 見ること                             |
| --- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| 1   | 空の Actor BP（`BP_Bot`）を作る。Static Mesh を付けて、コリジョンは `BlockAllDynamic` にする                                    | 撃ったとき弾が止まるか               |
| 2   | `BP_Bot` の Event Graph に `Event AnyDamage` → `Print String`（"HIT!"）を置く                                                   | レベルに置いて撃つと "HIT!" が出るか |
| 3   | 出なければ、弾 BP（`BP_FirstPersonProjectile`）の Hit 側に `Apply Damage`（Damaged Actor=Other Actor、Base Damage=1以上）を足す | 3 で足した後に "HIT!" が出るか       |
| 4   | 出たら `Print String` を `Destroy Actor` に替える                                                                               | 撃つと消えれば成功                   |

これが通れば、設計の一番大事な土台ができたことになるよ。
StartPanel も同じ `Event AnyDamage` で作れるし、あとの Manager 側は全部その上に乗せるだけ。

"HIT!" が出たかどうか、教えてね！

## 実装方針

### フローチャート

```mermaid
flowchart TD
    A["StartPanelを撃つ"] --> B{"State が Playing?"}
    B -- "はい" --> X["無視"]
    B -- "いいえ" --> C["StartTest: Score=0, Remaining=30, State=Playing"]
    C --> D["SpawnNextBot"]
    D --> E["Bot出現 + タイマー開始"]
    E --> F{"どうなった?"}
    F -- "撃たれた" --> G["OnBotFinished: bKilled=true"]
    F -- "時間切れ" --> H["OnBotFinished: bKilled=false"]
    G --> I["Score+1, Remaining-1"]
    H --> J["Remaining-1"]
    I --> K{"Remaining が 0?"}
    J --> K
    K -- "いいえ" --> D
    K -- "はい" --> L["EndTest: State=Finished, 最終スコア表示"]
    L --> A
```

### ちょっと豆知識

- **Hitscan**：DOOM（1993）の時代からある古典的な撃ち方。VALORANTの銃も基本はこれだよ。
- **Event Dispatcher**：デザインパターンの Observer（GoF『Design Patterns』, 1994）そのもの。C++だと Delegate と呼ぶよ。
- **Blueprint**：UE3 の Kismet（ビジュアルスクリプト）が進化して、UE4（2014）で生まれたよ。

## 0. 全体の地図

| クラス                     | 持つ変数                                                                       | 関数・イベント                                                                      |
| -------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| BP_Bot                     | `LifeTime`(float, 3.0)、`bFinished`(bool)                                      | Dispatcher `OnBotFinished(bKilled)`、関数 `FinishBot`、イベント `OnTimeUp`          |
| BP_BotSpawnArea            | `SpawnBox`                                                                     | 関数 `GetRandomLocation`（#8 で完成済み）                                           |
| BP_DisplayBoard            | `BoardText`(Text Render)                                                       | 関数 `UpdateDisplay(Score, Remaining)`、関数 `ShowFinalScore(Score)`                |
| BP_StartPanel              | `Manager`(参照)                                                                | `Event AnyDamage`                                                                   |
| BP_ShootingTestGameManager | `SpawnArea`、`DisplayBoard`、`Score`、`Remaining`、`TotalSpawns`、`bIsPlaying` | `StartTest`、`SpawnNextBot`、`OnBotFinishedHandler`、`EndTest`、関数 `RefreshBoard` |

※ この表は基本実装（チャレンジ前）の構成だよ。後半の「チャレンジ実装」で `CurrentLifeTime`・`CurrentLabel` や `SetDifficulty`、`ShowReady` が増えるよ。

作る順番はこうだよ。

1. BP_Bot を完成させる
2. Manager の中心部（#9、12〜14）を作って、仮のテストをする
3. DisplayBoard（#17、18）を作って Manager につなぐ
4. StartPanel（#3、4、5、19）を作って、最後に通しでテストする

## 1. BP_Bot の完成形（#6、7、10、11）

変数

| 名前      | 型      | 初期値 | 補足                                          |
| --------- | ------- | ------ | --------------------------------------------- |
| LifeTime  | Float   | 3.0    | 目のアイコンを押して Instance Editable にする |
| bFinished | Boolean | false  |                                               |

**Event Dispatcher**：My Blueprint の Event Dispatchers の **+** で `OnBotFinished` を作る。Details の Inputs に `bKilled`（Boolean）を足してね。

**関数 FinishBot**（入力：`bKilled` Boolean）

```txt
Branch( bFinished )
  True  : (nothing)
  False : Set bFinished = true
          -> Call OnBotFinished( bKilled )
          -> Destroy Actor
```

Event Graph

```txt
Event BeginPlay
  -> Set Timer by Event ( Time = LifeTime, Looping = false, Event = OnTimeUp )

Custom Event OnTimeUp
  -> FinishBot( bKilled = false )

Event AnyDamage
  -> FinishBot( bKilled = true )
```

`OnTimeUp` は、`Set Timer by Event` の赤い **Event** ピンから線を引っ張って「Add Custom Event」を選ぶと作れるよ。

## 2. BP_ShootingTestGameManager（#5、9、12〜16、19）

### 2-1. 作る

Content Browser で右クリック → Blueprint Class → Actor。名前は `BP_ShootingTestGameManager`にしてね。

変数

| 名前         | 型                                  | 初期値 | Instance Editable |
| ------------ | ----------------------------------- | ------ | ----------------- |
| SpawnArea    | BP_BotSpawnArea の Object Reference | なし   | **する**          |
| DisplayBoard | BP_DisplayBoard の Object Reference | なし   | **する**          |
| TotalSpawns  | Integer                             | 30     | する              |
| Score        | Integer                             | 0      | しない            |
| Remaining    | Integer                             | 0      | しない            |
| bIsPlaying   | Boolean                             | false  | しない            |

`BP_DisplayBoard` はまだ無いから、先に空の Actor BP を作っておいてね。中身は後で作るよ。

Instance Editable にするのは、レベルに置いたあと Details から相手を選べるようにするためだよ。

### 2-2. 関数 RefreshBoard（引数なし）

```txt
Is Valid ( DisplayBoard )
  Valid -> DisplayBoard.UpdateDisplay( Score, Remaining )
```

`Is Valid` を挟むのは、DisplayBoard を選び忘れたときに `Accessed None` を出さないためだよ。

※ `UpdateDisplay` は DisplayBoard 側で作る関数だから、3章で作るまでは `RefreshBoard` の中身は空でいいよ。

### 2-3. StartTest（#5、19）

Event Graph で右クリック → `Add Custom Event` → `StartTest`。

```txt
Custom Event StartTest
  -> Branch( bIsPlaying )
       True  : (nothing)
       False : Set Score = 0
               Set Remaining = TotalSpawns
               Set bIsPlaying = true
               Call RefreshBoard
               Call SpawnNextBot
```

`True` 側を何もつながないのが、プレイ中に開始パネルを撃っても無視する仕組みだよ。

### 2-4. SpawnNextBot（#9）

ここが山場だよ。関数じゃなくて、**Event Graph の Custom Event** で作ってね。次のノードを順につなぐよ。

```txt
Custom Event SpawnNextBot
  -> SpawnArea . Get Random Location        (Return: Location)
  -> Spawn Actor from Class
       Class                       = BP_Bot
       Spawn Transform             = Make Transform ( Location <- Location above )
       Collision Handling Override = Always Spawn, Ignore Collisions
  -> Return Value --drag--> "Assign On Bot Finished"
```

ひとつずつ説明するね。

1. **Get Random Location を呼ぶ**：変数 `SpawnArea` をグラフにドラッグして Get を選ぶ。そのピンから引っ張って `Get Random Location` を検索する。白い実行ピンがあるノードで、`Location` が出てくるよ。
2. **Spawn Actor from Class を置く**：右クリックで検索する。`Class` のプルダウンから `BP_Bot` を選ぶと、Return Value が `BP_Bot` 型に変わるよ。
3. **Spawn Transform を作る**：`Spawn Transform` ピンから引っ張って `Make Transform` を選ぶ。その `Location` に、手順1の `Location` をつなぐ。Rotation と Scale はそのままでいいよ。
4. **Collision Handling Override を設定する**：`Always Spawn, Ignore Collisions` を選ぶ。
5. **Assign を付ける**：`Spawn Actor from Class` の **Return Value** から引っ張って、`Assign On Bot Finished` を検索する。すると `Bind Event to OnBotFinished` と、赤い Custom Event が自動で出てくるよ。
6. **イベントの名前を変える**：その赤い Custom Event の名前を `OnBotFinishedHandler` に変える。`bKilled` の出力ピンは最初からあるよ。
7. **実行線をつなぐ**：`Spawn Actor from Class` の実行出力を、`Bind Event` の実行入力につなぐ。

これで「Bot を出して、Bot が終わったら教えてもらう」ところまでできたよ。Assign は、Bot が出た直後に付けるのがポイントなの。`OnBotFinishedHandler` は、Bot が終わるたびにここへ呼ばれるよ。

### 2-5. OnBotFinishedHandler（#12、13、14、16）

赤い Custom Event の先を、こう書くよ。

```txt
Custom Event OnBotFinishedHandler ( bKilled )
  -> Branch( bKilled )
       True  : Set Score = Score + 1  --+
       False : -------------------------+
                                        |
  -> Set Remaining = Remaining - 1  <---+   (TrueとFalse両方をここへつなぐ)
  -> Call RefreshBoard
  -> Branch( Remaining <= 0 )
       True  : Call EndTest
       False : Call SpawnNextBot
```

Blueprint では、1つのノードの実行入力に何本でも線をつなげられるよ。`Set Score` の出力と `False` ピンの両方を、`Set Remaining` につないでね。

「30回分」を数えるのは、**出した数じゃなくて終わった数**だよ。Bot を出すたびに数えると、30体目が終わる前に終了しちゃうの。

### 2-6. EndTest（#15）

```txt
Custom Event EndTest
  -> Set bIsPlaying = false
  -> Is Valid ( DisplayBoard )
       Valid -> DisplayBoard.ShowFinalScore( Score )
```

### 2-7. レベルに置いて参照を選ぶ

1. `BP_ShootingTestGameManager` をレベルにドラッグして置く
2. 置いた Manager を選んで、Details の `SpawnArea` で、レベル上の `BP_BotSpawnArea` を選ぶ
3. `DisplayBoard` も、3章で置いたら選ぶ

### 2-8. 仮のテスト

Manager の Event Graph に、一時的にこれを足してね。

```txt
Event BeginPlay -> StartTest
```

Play すると、Bot が箱の中のランダムな場所に出るはずだよ。
撃つと次の Bot が出て、3秒たっても次が出る。
30体で止まれば成功！
確認できたら、この BeginPlay は消してね。

#### `accessed none trying to` が出る問題

たぶん、レベルに置いた Manager の **`SpawnArea` が空っぽ**だよ。
ただエラー文が「trying to ...」で切れてるから、断定はできないの。
**「read property」のあとに続く名前**が、原因を教えてくれるよ。

##### 原因を絞る

| 「read property」の後ろ                | 原因                                      | 直し方                                                                                                                                              |
| -------------------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SpawnArea`                            | Manager の `SpawnArea` が未設定           | 下の手順1                                                                                                                                           |
| `CallFunc_SpawnActor_ReturnValue` など | Bot の生成に失敗してる                    | `Spawn Actor from Class` の **Class** が `BP_Bot` になってるか確認する。`Collision Handling Override` が `Always Spawn, Ignore Collisions` かも確認 |
| `DisplayBoard`                         | `RefreshBoard` に `Is Valid` が入ってない | 2-2 のとおり `Is Valid` を挟む                                                                                                                      |

##### 手順1：SpawnArea を設定する

よくある間違いが、**設定する場所を間違えてる**ことだよ。

1. Blueprint の画面じゃなくて、**レベルの画面（Outliner）**で、置いた `BP_ShootingTestGameManager` をクリックする
2. 右の **Details** にある `SpawnArea` のプルダウンを開く
3. レベル上の `BP_BotSpawnArea` を選ぶ

Blueprint のエディタ内（Class Defaults）では、レベル上のアクターを選べないの。だから、必ずレベル側から選んでね。

`BP_BotSpawnArea` がプルダウンに出てこなかったら、レベルに置き忘れてるよ。

##### エラーの場所を見つける

Output Log や Message Log のエラーに、青いリンクが付いてることがあるの。
クリックすると、問題のノードに飛べるよ。
ここまで分かれば、あとは見るだけで原因が分かるはず。

##### それでも直らなかったら

次の2つを教えてね。

1. エラー文の全文（特に `read property` の後ろ）
2. Manager を選んだときの Details パネルのスクショ

あとは、`SpawnNextBot` のグラフのスクショがあれば、すぐ見つけられるよ。

## 3. BP_DisplayBoard（#17、18）

**コンポーネント**（Components パネルの **+ Add**）

| 名前      | 種類        | 設定                                                                         |
| --------- | ----------- | ---------------------------------------------------------------------------- |
| BoardMesh | Static Mesh | Mesh=`Cube`、Scale=(0.1, 3, 1.5)                                             |
| BoardText | Text Render | Location=(6, 0, 0)、Text=`READY`、World Size=40、Horizontal Alignment=Center |

文字を X=6 にするのは、板の厚みの半分（0.1×100÷2=5）より少し手前に出すためだよ。文字は +X 側から見ると読めるの。裏返って見えたら、レベル上で板を Yaw 180 回転してね。

### 関数 UpdateDisplay

（入力：`Score` Integer、`Remaining` Integer）

```txt
Format Text ( Format = "Score: {S}   Remaining: {R}", S <- Score, R <- Remaining )
  -> Set Text ( Target = BoardText, Value = Format Text result )
```

`Format Text` は、`{S}` と `{R}` を書くと入力ピンが自動で出てくるよ。

#### `set text` が `rich text` になる問題

1. Components パネルから BoardText をグラフにドラッグして、Get を選ぶ
2. その BoardText のピンから線を引っ張って離す
3. 検索欄に Set Text と入れる
4. 候補のカテゴリが Rendering > Components > Text Render のものを選ぶ
5. Format Text の Result を、Set Text の Value につなぐ

### 関数 ShowFinalScore

（入力：`Score` Integer）

```txt
Format Text ( Format = "FINISH!  Score: {S}", S <- Score )
  -> Set Text ( Target = BoardText, Value = Format Text result )
```

作ったら、Manager の `RefreshBoard` の中身（`UpdateDisplay` を呼ぶ所）をつなぐよ。レベルに置いて、Manager の `DisplayBoard` に選んでね。

## 4. BP_StartPanel（#3、4、5、19）

**コンポーネント**：DisplayBoard と同じ作りだよ。名前だけ変えて `PanelMesh` と `PanelText`（Text=`START`）にしてね。

| 見る所                     | 正しい設定                    |
| -------------------------- | ----------------------------- |
| `PanelMesh` の Static Mesh | `Cube`                        |
| `PanelMesh` の Scale       | **(0.1, 3, 1.5)**（X が薄い） |
| `PanelText` の親           | **DefaultSceneRoot の直下**   |
| `PanelText` の Location    | (6, 0, 0)                     |
| `PanelText` の Rotation    | (0, 0, 0)                     |

Cube は 100 の大きさだから、X を 0.1 倍すると厚みが 10 になるの。
半分の 5 より外側の 6 に文字を置くと、板の表面のすぐ手前に出るよ。

---

### 親の付け替え

Components パネルで、`PanelText` が `PanelMesh` の**子（インデント）**になってないかな？

子になってると、板の Scale を引き継いで、文字が潰れたり埋まったりするの。
`PanelText` を `DefaultSceneRoot` にドラッグして、兄弟にしてね。

### それでも見えないとき

- Text Render は**表側（+X）からしか見えない**の。レベル上で板を Yaw 180 回すと、裏表が入れ替わるよ。
- 色が白くて見えにくいなら、`PanelText` の **Text Render Color** を変えてみてね。

---

**変数**：`Manager`（`BP_ShootingTestGameManager` の Object Reference、**Instance Editable**）

Event Graph

```txt
Event AnyDamage
  -> Is Valid ( Manager )
       Valid -> Manager.StartTest
```

レベルに置いたら、Details の `Manager` で、レベル上の Manager を選んでね。

これで、パネルを撃つ → `StartTest` → Bot が出る、という流れになるよ。
終了後にもう一度撃てば、`StartTest` の先頭で `bIsPlaying` が false だから、新しいテストが始まる（#19）よ。

## 豆知識

「30体の Bot のどこで終わるか」を間違えるのは、プログラミングで有名な **off-by-one error（1ズレるバグ）**だよ。
「柵杭問題」とも言って、30本の杭を立てると隙間は29個しかないでしょ？
数える対象が杭か隙間かで、1ズレるの。
今回は「終わった数」で数えるって決めたから大丈夫だよ。

## チャレンジ

制作した射撃テストでも、3段階を切り替えられるようにしてください。
選んだスピードでボットの表示時間が変わり、30回のテストが最後まで実行できれば完成です。
設定を切り替える画面や操作方法は自由です。

| スピード | 違い                                 |
| -------- | ------------------------------------ |
| イージー | ボットが長く表示され、狙う時間がある |
| ノーマル | イージーより短い時間で消える         |
| ハード   | 最も短い時間で消える                 |

## 実装方針

| 方式                                | 手間 | 理由                                                                             |
| ----------------------------------- | ---- | -------------------------------------------------------------------------------- |
| **撃って選ぶパネル3枚（おすすめ）** | 小   | StartPanel を複製するだけ。マウス操作もいらない                                  |
| HUD（UMG のボタン）                 | 大   | マウスカーソルの表示と、入力モードの切り替えが必要。FPS だと切り替えがややこしい |
| キーボード（1/2/3）                 | 小   | UI なしで済むけど、いま何の難易度か分かりにくい                                  |

HUD は、あとで「ゲーム開始前のメニュー画面」として足せるよ。まずはパネルで作るのがいいと思う。

### 設計：難易度は「パネルが持つデータ」にする

流れはこうだよ。

```txt
Shoot EASY panel   -> Manager.SetDifficulty( 4.0, "EASY" )
                        -> (not playing) store CurrentLifeTime / CurrentLabel
                        -> Board shows "READY [EASY]"

Shoot START panel  -> Manager.StartTest
                        -> SpawnNextBot passes CurrentLifeTime to the new Bot
```

| クラス                     | 変更                                                                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| BP_Bot                     | `LifeTime` を **Expose on Spawn** にする                                                                                        |
| BP_DifficultyPanel（新規） | `BP_StartPanel` を複製。変数 `Manager`、`LifeTime`(float)、`Label`(Text) を Instance Editable にする                            |
| Manager                    | 変数 `CurrentLifeTime`(float, 2.5)、`CurrentLabel`(Text, "NORMAL")、イベント `SetDifficulty`、`SpawnNextBot` で LifeTime を渡す |
| BP_DisplayBoard            | 関数 `ShowReady(Label)` を追加。`UpdateDisplay` と `ShowFinalScore` に `Label` を足す                                           |

### 肝：Bot に難易度を渡す方法

1. `BP_Bot` を開いて、My Blueprint の `LifeTime` を選ぶ
2. Details で **Instance Editable** と **Expose on Spawn** の両方にチェックを入れる
3. Compile する
4. Manager の `Spawn Actor from Class`（Class=`BP_Bot`）に、**Life Time** という入力ピンが増える
5. そこに `CurrentLifeTime` をつなぐ

ピンが出ないときは、Class を一度 `BP_Bot` に選び直すと出るよ。Bot 側のタイマー処理は、何も変えなくていいの。

### 肝：Manager の SetDifficulty

```txt
Custom Event SetDifficulty ( InLifeTime, InLabel )
  -> Branch( bIsPlaying )
       True  : (nothing)                   <- play中は変更不可
       False : Set CurrentLifeTime = InLifeTime
               Set CurrentLabel = InLabel
               DisplayBoard.ShowReady( CurrentLabel )
```

DifficultyPanel は、`Event AnyDamage` で `Manager.SetDifficulty( LifeTime, Label )` を呼ぶだけだよ。

### 配置と数値の目安

レベルに3枚置いて、Details で値を変えるの。

| パネル | LifeTime | Label  |
| ------ | -------- | ------ |
| EASY   | 4.0      | EASY   |
| NORMAL | 2.5      | NORMAL |
| HARD   | 1.5      | HARD   |

数値は遊んで調整してね。
変数が Instance Editable だから、コンパイルし直さなくても変えられるよ。

### 実装方針豆知識

- 難易度選択の古典は DOOM（1993）だよ。"I'm too young to die" から始まる難易度名で、難易度によって敵の数が変わったの。ゲームの難易度はずっと「パラメータの切り替え」なんだよね。
- ちょうどいい難しさは、**フロー理論**（チクセントミハイ, 1990）で説明されるよ。難しすぎると不安、簡単すぎると退屈になって、技術に合った所が一番のめり込めるの。
- 射撃場なら **Fitts の法則**（Paul Fitts, 1954）も使えるよ。的に当てる難しさは、的までの距離と的の大きさで決まるの。だから次の拡張で、時間だけじゃなく**ボットの大きさ**も難易度に混ぜられるよ。

## チャレンジ実装

進め方はこうだよ。
上から順に作ってね。

| 順  | 作るもの           | 目的                                     |
| --- | ------------------ | ---------------------------------------- |
| 1   | BP_Bot             | 生成時に消える時間を受け取れるようにする |
| 2   | BP_DisplayBoard    | 難易度名を表示できるようにする           |
| 3   | Manager            | 難易度を覚えて、Bot に渡す               |
| 4   | BP_DifficultyPanel | 撃つと難易度が変わるパネル               |
| 5   | レベルに配置       | 3枚置いて、値を設定する                  |

### 手順1：BP_Bot の LifeTime を渡せるようにする

1. `BP_Bot` を開く
2. My Blueprint の変数 `LifeTime` を選ぶ
3. Details で **Instance Editable** と **Expose on Spawn** にチェックを入れる
4. Compile する

Expose on Spawn の値は、BeginPlay より前に入るの。
だから、いまのタイマー処理は何も変えなくて大丈夫だよ。

### 手順2：BP_DisplayBoard を難易度対応にする

### 2-1. 関数 ShowReady を新規作成

入力：`Label` Text

```txt
Format Text ( Format = "READY  [{L}]", L <- Label )
  -> Set Text ( Target = BoardText, Value = Format Text result )
```

### 2-2. 関数 UpdateDisplay に入力を足す

関数を選んで、Details の Inputs で **+ New**。`Label`（Text）を追加するよ。

```txt
Format Text ( Format = "{L}  Score: {S}  Remaining: {R}", L <- Label, S <- Score, R <- Remaining )
  -> Set Text ( Target = BoardText, Value = Format Text result )
```

### 2-3. 関数 ShowFinalScore に入力を足す

同じように `Label`（Text）を追加してね。

```txt
Format Text ( Format = "FINISH!  {L}  Score: {S}", L <- Label, S <- Score )
  -> Set Text ( Target = BoardText, Value = Format Text result )
```

文字が長くなるから、`BoardText` の World Size を少し小さく（30前後）してね。

Board の BeginPlay で `Set Text` をしてたら、消してね。
Manager の最初の表示と競合しちゃうの。

### 手順3：Manager を難易度対応にする

#### 3-1. 変数を追加

| 名前            | 型    | 初期値 |
| --------------- | ----- | ------ |
| CurrentLifeTime | Float | 2.5    |
| CurrentLabel    | Text  | NORMAL |

初期値は、Compile してから Details の Default Value に入れてね。

#### 3-2. Custom Event SetDifficulty を作る

Inputs に `InLifeTime`（Float）と `InLabel`（Text）を足してね。

```txt
Custom Event SetDifficulty ( InLifeTime, InLabel )
  -> Branch( bIsPlaying )
       True  : (nothing)
       False : Set CurrentLifeTime = InLifeTime
               Set CurrentLabel = InLabel
               Is Valid ( DisplayBoard )
                 Valid -> DisplayBoard.ShowReady( CurrentLabel )
```

プレイ中は `True` で何もしないから、テスト中に難易度は変わらないよ。

#### 3-3. SpawnNextBot の Spawn Actor に Life Time をつなぐ

手順1のあと、`Spawn Actor from Class` に **Life Time** のピンが増えてるはずだよ。
そこに `CurrentLifeTime` をつないでね。
ピンが出ないときは、Class を選び直すか、ノードを右クリックして **Refresh Nodes** してね。

#### 3-4. 既存の呼び出しに Label をつなぐ

関数の入力を増やしたから、呼び出し側に新しいピンが出てるよ。

| 場所                              | つなぐもの               |
| --------------------------------- | ------------------------ |
| `RefreshBoard` の `UpdateDisplay` | `Label` ← `CurrentLabel` |
| `EndTest` の `ShowFinalScore`     | `Label` ← `CurrentLabel` |

#### 3-5. 最初の表示

```txt
Event BeginPlay
  -> Is Valid ( DisplayBoard )
       Valid -> DisplayBoard.ShowReady( CurrentLabel )
```

### 手順4：BP_DifficultyPanel を作る

1. Content Browser で `BP_StartPanel` を右クリック → **Duplicate** で、名前を `BP_DifficultyPanel` にする
2. 開いて、変数を追加する

   | 名前     | 型                                | 初期値 | Instance Editable          |
   | -------- | --------------------------------- | ------ | -------------------------- |
   | Manager  | BP_ShootingTestGameManager の参照 | なし   | する（複製元から引き継ぎ） |
   | LifeTime | Float                             | 2.5    | する                       |
   | Label    | Text                              | NORMAL | する                       |

3. Event Graph を直す

   ```txt
   Event AnyDamage
     -> Is Valid ( Manager )
         Valid   -> Manager.SetDifficulty( LifeTime, Label )     <- StartTest から差し替え
         Invalid -> Print String ( "Manager is None" )
   ```

4. パネルの文字を自動で変える。My Blueprint の **Construction Script** を開いて、こうつなぐよ。

   ```txt
   Construction Script
     -> Set Text ( Target = PanelText, Value = Label )
   ```

こうすると、レベル上で `Label` を変えるだけで、パネルの文字も変わるの。

### 手順5：レベルに置く

`BP_DifficultyPanel` を3枚置いて、Details で設定してね。

| パネル | Manager        | LifeTime | Label  |
| ------ | -------------- | -------- | ------ |
| 1枚目  | Manager を選ぶ | 4.0      | EASY   |
| 2枚目  | Manager を選ぶ | 2.5      | NORMAL |
| 3枚目  | Manager を選ぶ | 1.5      | HARD   |

並べ方の目安だよ。パネルの幅が 300 だから、350 以上あけてね。

```txt
   [EASY]     [NORMAL]     [HARD]
              [START]
```

### テスト手順

1. Play → ボードに `READY  [NORMAL]` と出る
2. HARD を撃つ → `READY  [HARD]` に変わる
3. START を撃つ → Bot がすぐ消える（1.5秒）
4. プレイ中に EASY を撃つ → **何も変わらない**
5. 終了後に EASY を撃つ → `READY  [EASY]`。START を撃つと 4 秒になる

### チャレンジ問題豆知識

作るときに値を渡すのは、プログラミングでいう**コンストラクタ引数**（依存性注入）と同じ考え方だよ。
「あとから Bot に書き換えに行く」より、「出すときに渡す」ほうが、タイミングのバグが起きにくいの。
