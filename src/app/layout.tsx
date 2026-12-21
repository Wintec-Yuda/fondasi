import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import { Sidebar } from "@/components/sidebar";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
	title: { default: "Fondasi — Fundamental untuk vibe coding", template: "%s · Fondasi" },
	description:
		"Panduan fundamental membuat website dan aplikasi dalam bahasa Indonesia: apa, kenapa, kapan, dan bagaimana, plus cara meminta dan memeriksa kode buatan AI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="id" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
			<body className="min-h-dvh font-sans">
				<a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2">
					Langsung ke isi
				</a>
				<header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
					<div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 sm:px-6">
						<Link href="/" className="flex items-baseline gap-2">
							<span className="text-lg font-semibold tracking-tight">Fondasi</span>
							<span className="hidden text-sm text-muted sm:inline">fundamental untuk vibe coding</span>
						</Link>
						<a
							href="https://github.com/Wintec-Yuda/fondasi"
							target="_blank"
							rel="noreferrer"
							className="ml-auto rounded-md px-2 py-1 text-sm text-muted transition-colors hover:text-fg"
						>
							GitHub
						</a>
					</div>
				</header>
				<div className="mx-auto flex max-w-7xl gap-10 px-4 sm:px-6">
					<Suspense fallback={<div className="hidden w-64 shrink-0 lg:block" />}>
						<Sidebar />
					</Suspense>
					<main id="content" className="min-w-0 flex-1 py-8 lg:py-12">
						{children}
					</main>
				</div>
				<footer className="mt-16 border-t border-line">
					<div className="mx-auto max-w-7xl px-4 py-6 pb-20 text-sm text-muted sm:px-6 lg:pb-6">
						Dibuat oleh{" "}
						<a href="https://m-yuda.vercel.app" target="_blank" rel="noreferrer" className="text-fg underline underline-offset-4">
							Mochamad Yuda Trinurais
						</a>
						. Setiap rekomendasi mencantumkan sumbernya.
					</div>
				</footer>
			</body>
		</html>
	);
}
