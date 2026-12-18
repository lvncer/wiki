/** 構造化データ(JSON-LD)を script タグで出す。`<` をエスケープして、本文由来の文字列でタグが閉じないようにする。 */
export default function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON.stringify した自前のデータだけを出す。`<` はエスケープ済み
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
