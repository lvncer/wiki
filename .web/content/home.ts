// トップページの文言。並べ方は app/page.tsx。

/** 検索結果に出るタイトルと説明。「lvncer wiki」でも見つかるよう別名を入れている。 */
export const HOME_TITLE = "lvncerpedia - lvncer の個人 Wiki";

export const HOME_DESCRIPTION =
  "lvncer の個人 Wiki(lvncer wiki)。経営・計算機・デザイン・人文・情報・教養・理学・開発・ツールの分野ごとに、調べたことや学んだことを記録しています。";

export const HOME_MOTTO = "知性とは、生涯をかけて紡ぐ魂の軌跡。";

export const HOME_WARNING =
  "記録なき知は、降りしきる雪に埋もれる足跡のように、やがて無へと還る。";

export const HOME_CATEGORY_INTRO =
  "lvncerpedia の大項目は、大学の学部を手本に「分野」で切る。フォルダの軸は分野の1本だけにして、ツール名・媒体・用途のような横断軸はリンクで持つ。";

/** wiki/ 直下のフォルダ名をキーにした、カテゴリカードの説明。
 *  school = 大学での見立て、scope = 入れるもの。ここに無いフォルダは名前だけのカードになる。 */
export const HOME_CATEGORIES: Record<
  string,
  { school: string; scope: string }
> = {
  "business-administration": {
    school: "経営学部",
    scope: "経営戦略、論理的思考、組織行動、プロジェクトマネジメント",
  },
  "computer-science": {
    school: "情報科学部（理論）",
    scope:
      "計算機の理論と仕組み（コンパイラ、OS、コンピューターグラフィックス）",
  },
  design: {
    school: "デザイン学部",
    scope:
      "デザインの考え方、制作ツール（Figma、ドット絵）、フォント、プレゼン、ゲーム制作",
  },
  humanities: {
    school: "文学部",
    scope: "学問としての人文（語学など）",
  },
  information: {
    school: "情報学部",
    scope: "AI・LLM、データ（DB、SQL）",
  },
  "liberal-arts": {
    school: "教養・課外活動",
    scope:
      "生活・趣味・時事（ゲーム、筋トレ、栄養、スポーツ、ニュース、イベント）",
  },
  science: {
    school: "理学部",
    scope: "数学などの自然科学",
  },
  "software-engineering": {
    school: "工学部",
    scope: "ソフトウェアの設計・実装・品質・運用",
  },
  tools: {
    school: "全学共通の設備",
    scope:
      "分野を問わず使う環境・道具（エディタ、シェル、PCセットアップ、ハードウェア）",
  },
};
