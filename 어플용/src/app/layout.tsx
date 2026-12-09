import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Metty", template: "%s · Metty" },
  description: "롤체(TFT) 아이템 조합표와 챔피언 사전",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <header className="sticky top-0 z-20 border-b border-line bg-base/95 backdrop-blur">
          <div className="mx-auto flex max-w-[1100px] items-center gap-4 px-4 py-2">
            {/* 로고 자리 (라이엇 로고는 쓰지 않는다) */}
            <Link href="/" className="shrink-0 text-[16px] font-bold tracking-[-0.02em]">
              Metty
            </Link>
            <SiteNav />
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1100px] flex-1 px-4 py-6">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
