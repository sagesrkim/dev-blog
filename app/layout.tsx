import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import Profile from "@/components/Profile";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "dev-blog",
  description: "개발 성장 기록 겸 포트폴리오",
};

// 기본은 화이트(라이트). 사용자가 다크를 선택한 경우에만 적용 — 페인트 전 실행해 깜빡임 방지
const noFlashTheme = `try{if(localStorage.theme==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashTheme }} />
      </head>
      <body className="min-h-full flex flex-col">
        <header className="border-b border-neutral-200 dark:border-neutral-800">
          <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
            <Link href="/" className="font-semibold tracking-tight">
              dev-blog
            </Link>
            <div className="flex items-center gap-5 text-sm text-neutral-600 dark:text-neutral-400">
              <Link href="/" className="hover:text-neutral-900 dark:hover:text-neutral-100">글</Link>
              <Link href="/search" className="hover:text-neutral-900 dark:hover:text-neutral-100">검색</Link>
              <Link href="/about" className="hover:text-neutral-900 dark:hover:text-neutral-100">About</Link>
              <ThemeToggle />
            </div>
          </nav>
        </header>
        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-6 py-10 md:flex-row md:gap-10">
          <aside className="md:w-44 md:shrink-0">
            <div className="md:sticky md:top-10">
              <Profile />
            </div>
          </aside>
          <main className="min-w-0 flex-1">{children}</main>
        </div>
        <footer className="border-t border-neutral-200 py-6 text-center text-sm text-neutral-400 dark:border-neutral-800">
          © 2026 dev-blog
        </footer>
      </body>
    </html>
  );
}
