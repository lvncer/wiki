import { execFileSync } from "node:child_process";
import path from "node:path";
import { REPO_ROOT } from "./fs";

export interface GitFileInfo {
  createdAuthor: string;
  createdAt: string;
  lastUpdatedAuthor: string;
  lastUpdatedAt: string;
}

// 行の先頭に付けてコミット区切り行だと分かるようにするマーカー。ファイルパスには
// 現れない制御文字なので、"\x01区切りのフィールド" を誤ってパスと混同しない。
const COMMIT_PREFIX = "\x02";
const FIELD_SEP = "\x01";

/** リポジトリ全履歴を1回の `git log` でまとめて読み、ファイルパス(リポジトリルート相対、
 *  例 "wiki/software-engineering/README.md")ごとに、作成と最終更新のコミットを求める。
 *  ファイルごとに `git log` するより大幅に速い。
 *  移動・改名は同じ記事として扱う。古いパスの履歴も引き継ぎ、中身が変わらない移動は更新に数えない。
 *  shallow clone・git 不在・リポジトリ外では空の Map を返す(ビルドを落とさない)。 */
function loadGitHistory(): Map<string, GitFileInfo> {
  const result = new Map<string, GitFileInfo>();
  let output: string;
  try {
    output = execFileSync(
      "git",
      [
        "-c",
        "core.quotepath=false", // 日本語ファイル名が8進数エスケープされるのを防ぐ
        "log",
        // 索引の自動更新コミット(.github/workflows/gen-index.yml)は、
        // 作成者・最終更新日・直近の変更履歴の対象にしない。
        "--fixed-strings",
        "--invert-grep",
        "--grep=[auto-index]",
        `--format=${COMMIT_PREFIX}%H${FIELD_SEP}%an${FIELD_SEP}%aI`,
        "--name-status",
        // 移動・改名を検出する。-l0 は、一度に大量のファイルを動かしたコミットでも検出を省かないため。
        "-M",
        "-l0",
        "--no-rename-empty", // 空ファイルどうしは中身が必ず一致するので、別の記事と取り違えないようにする
        // `-- wiki` で絞らない。絞ると、wiki/ の外から移した記事の、移動前の履歴が見えなくなる。
      ],
      { cwd: REPO_ROOT, encoding: "utf-8", maxBuffer: 1024 * 1024 * 16 },
    );
  } catch {
    return result;
  }

  // git log は新しい順に出るので、過去へさかのぼりながら読む。
  // pathOwner は「その時点でそのパスにあった記事」。null は、記事がそこへ移ってくる前なので数えない。
  const pathOwner = new Map<string, GitFileInfo | null>();
  // 今のところ、中身が変わらない移動しか見つかっていない記事。
  const onlyMoved = new Set<GitFileInfo>();

  let currentAuthor = "";
  let currentDate = "";
  for (const line of output.split("\n")) {
    if (line.startsWith(COMMIT_PREFIX)) {
      const [, author, date] = line.slice(1).split(FIELD_SEP);
      currentAuthor = author ?? "";
      currentDate = date ?? "";
      continue;
    }
    // "M\tパス" / "R100\t古いパス\t新しいパス"(R の後ろの数字は中身の一致率)
    const [status, firstPath, newPath] = line.split("\t");
    if (!firstPath) continue;
    const file = newPath ?? firstPath;

    let info = pathOwner.get(file);
    if (info === null) continue;
    if (!info) {
      info = {
        createdAuthor: currentAuthor,
        createdAt: currentDate,
        lastUpdatedAuthor: currentAuthor,
        lastUpdatedAt: currentDate,
      };
      result.set(file, info);
      pathOwner.set(file, info);
      onlyMoved.add(info);
    }

    // さかのぼるたびに上書きするので、最後に残った値が最古(= 作成)になる。
    info.createdAuthor = currentAuthor;
    info.createdAt = currentDate;
    if (onlyMoved.has(info)) {
      info.lastUpdatedAuthor = currentAuthor;
      info.lastUpdatedAt = currentDate;
      if (status !== "R100") onlyMoved.delete(info);
    }

    // これより過去では、この記事は古いパスにある。
    if (newPath) {
      pathOwner.set(newPath, null);
      pathOwner.set(firstPath, info);
    }
  }

  return result;
}

let cached: Map<string, GitFileInfo> | null = null;

/** absPath(wiki/ 配下の .md の絶対パス)に対応する git 履歴情報。
 *  shallow clone や未コミットファイルでは undefined。 */
export function gitInfoFor(absPath: string): GitFileInfo | undefined {
  if (!cached) cached = loadGitHistory();
  const rel = path.relative(REPO_ROOT, absPath).split(path.sep).join("/");
  return cached.get(rel);
}
