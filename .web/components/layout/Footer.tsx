import Link from "next/link";
import GitHubLink from "./GitHubLink";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ink-300 bg-white dark:border-ink-700 dark:bg-ink-900">
      {/* 狭い画面は縦に並べる。sm 以上は左右を同じ幅にして、License を画面の真ん中に置く */}
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-16 text-sm text-ink-500 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-6 dark:text-ink-400">
        <p>&copy; {year} lvncerpedia</p>
        <Link href="/license" className="hover:underline">
          License
        </Link>
        {/* flex にしないとリンクが inline になり、ボタンの枠が崩れる */}
        <div className="flex sm:justify-self-end">
          <GitHubLink />
        </div>
      </div>
    </footer>
  );
}
