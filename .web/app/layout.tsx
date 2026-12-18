import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import BackToTop from "@/components/layout/BackToTop";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import FileTreeSidebar from "@/components/panels/FileTreeSidebar";
import { HOME_DESCRIPTION } from "@/content/home";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import "katex/dist/katex.min.css";
import "./globals.css";

// 各ページは lib/seo/metadata.ts の pageMetadata で openGraph ごと上書きする。
// ここの値は、それを使わないページ(404 など)の既定。
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: HOME_DESCRIPTION,
  openGraph: {
    siteName: SITE_NAME,
    locale: "ja_JP",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className="min-h-screen bg-white font-sans text-ink-800 dark:bg-ink-900 dark:text-ink-100">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          themes={["light", "dark", "beige", "blue"]}
        >
          <Header />
          <FileTreeSidebar />
          {/* 色付きテーマでは、中央の白い帯(幅は --sheet-half の2倍)の左右を塗る。
              背景で描くので本文の幅と位置は変わらない。data-wide のページは帯を広げる */}
          <div className="[--sheet-half:30rem] has-data-wide:[--sheet-half:36rem] tinted:bg-[linear-gradient(to_right,var(--side-color)_calc(50%-var(--sheet-half)),white_0_calc(50%+var(--sheet-half)),var(--side-color)_0)]">
            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
              {children}
            </main>
          </div>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
