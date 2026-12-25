"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  getTaskCheckOverrides,
  hashTaskText,
  setTaskCheckOverrides,
} from "@/lib/client/taskChecks";

/** 項目自身の文面(ネストした子リストの文面は含めない)。 */
function ownText(li: HTMLLIElement): string {
  let text = "";
  for (const node of Array.from(li.childNodes)) {
    if (node instanceof HTMLElement && /^(UL|OL)$/.test(node.tagName)) continue;
    text += node.textContent ?? "";
  }
  return text;
}

/** 項目が属するチェックリスト。入れ子の子は、一番外側の親リストにまとめる。 */
function outerTaskList(box: Element): Element | null {
  let list: Element | null = null;
  for (let el = box.parentElement; el; el = el.parentElement) {
    if (el.classList.contains("contains-task-list")) list = el;
  }
  return list;
}

/** 記事内の `- [ ]` / `- [x]` を、ユーザーが手動でチェックできるようにする。
 *  - Markdown に書かれた状態がデフォルト。ユーザーが変えた分だけ localStorage(記事ごと)に残す。
 *  - デフォルトに戻したら保存から消す(後から Markdown 側を直したときに追従できるように)。
 *  - `- [xx]`(FAILED)は input を持たないので対象外で、書いた状態のまま固定表示される。
 *  - チェックリストごとに「チェック済み / 全体」を上に表示する(`[xx]` は数えない)。
 *  Markdown の生成ロジックには触れず、レンダリング後の DOM を後付けで強化するだけ。 */
export default function TaskCheckboxes({
  storageKey,
}: {
  storageKey?: string;
}) {
  const pathname = usePathname();

  useEffect(() => {
    // 末尾スラッシュの有無で別記事扱いにならないよう正規化する。
    const articlePath = storageKey ?? (pathname.replace(/\/+$/, "") || "/");
    const overrides = getTaskCheckOverrides(articlePath);
    const boxes = Array.from(
      document.querySelectorAll<HTMLInputElement>(
        'article li.task-list-item > input[type="checkbox"]',
      ),
    );
    const cleanups: (() => void)[] = [];
    // 同じ文面の項目が複数あっても別々に保存できるよう、2つ目以降には出現順の連番を付ける。
    const seen = new Map<string, number>();
    const lists = new Map<Element, HTMLInputElement[]>();

    for (const box of boxes) {
      const li = box.closest("li");
      if (!li) continue;

      const hash = hashTaskText(ownText(li));
      const nth = (seen.get(hash) ?? 0) + 1;
      seen.set(hash, nth);
      const key = nth === 1 ? hash : `${hash}#${nth}`;

      // remark-gfm は disabled 付きで出力するので、ユーザーが操作できるように外す。
      const markdownDefault = box.defaultChecked;
      box.disabled = false;
      if (key in overrides) box.checked = overrides[key];

      const onChange = () => {
        if (box.checked === markdownDefault) delete overrides[key];
        else overrides[key] = box.checked;
        setTaskCheckOverrides(articlePath, overrides);
      };
      box.addEventListener("change", onChange);
      cleanups.push(() => box.removeEventListener("change", onChange));

      const list = outerTaskList(box);
      if (!list) continue;
      const items = lists.get(list);
      if (items) items.push(box);
      else lists.set(list, [box]);
    }

    // 保存していたチェックを反映した後に数える。
    for (const [list, items] of lists) {
      const counter = document.createElement("div");
      counter.className = "task-counter";
      const update = () => {
        const checked = items.filter((box) => box.checked).length;
        counter.textContent = `${checked} / ${items.length}`;
      };
      update();
      list.before(counter);
      // change は項目から親のリストへ伝わるので、リストで受ける。
      list.addEventListener("change", update);
      cleanups.push(() => {
        list.removeEventListener("change", update);
        counter.remove();
      });
    }

    return () => {
      for (const fn of cleanups) fn();
    };
  }, [pathname, storageKey]);

  return null;
}
