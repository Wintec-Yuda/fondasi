import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LevelBadge, SoonBadge } from "@/components/level-badge";
import { PageSkeleton } from "@/components/skeleton";
import { materi } from "@/content/materi";
import { findSubtopic, topics } from "@/content/topics";

const urutan = topics.flatMap((t) => t.subtopik.map((s) => ({ topic: t, sub: s })));

export function generateStaticParams() {
	return urutan.map(({ topic, sub }) => ({ topik: topic.slug, subtopik: sub.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[topik]/[subtopik]">): Promise<Metadata> {
	const { topik, subtopik } = await params;
	const found = findSubtopic(topik, subtopik);
	return found ? { title: `${found.sub.judul} — ${found.topic.judul}`, description: found.sub.ringkas } : {};
}

// params dibaca di dalam Suspense supaya kerangka halaman bisa di-prefetch sekali untuk semua link.
export default function SubtopicPage({ params }: PageProps<"/[topik]/[subtopik]">) {
	return (
		<Suspense fallback={<PageSkeleton />}>
			<Subtopic params={params} />
		</Suspense>
	);
}

async function Subtopic({ params }: { params: PageProps<"/[topik]/[subtopik]">["params"] }) {
	const { topik, subtopik } = await params;
	const found = findSubtopic(topik, subtopik);
	if (!found) notFound();
	const { topic, sub } = found;

	const key = `${topic.slug}/${sub.slug}`;
	const Content = materi[key] ?? null;
	if (Boolean(Content) !== Boolean(sub.siap)) {
		throw new Error(`Subtopik ${key}: penanda "siap" di topics.ts tidak cocok dengan daftar di materi.ts`);
	}

	const index = urutan.findIndex((u) => u.topic.slug === topic.slug && u.sub.slug === sub.slug);
	const prev = urutan[index - 1];
	const next = urutan[index + 1];

	return (
		<article className="max-w-3xl">
			<nav aria-label="Lokasi" className="flex flex-wrap gap-1.5 text-sm text-muted">
				<Link href="/" className="hover:text-fg">
					Beranda
				</Link>
				<span aria-hidden>/</span>
				<Link href={`/${topic.slug}`} className="hover:text-fg">
					{topic.judul}
				</Link>
			</nav>
			<div className="mt-3 flex flex-wrap items-center gap-3">
				<h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{sub.judul}</h1>
				<LevelBadge level={sub.level} />
				{!sub.siap && <SoonBadge />}
			</div>
			<p className="mt-3 text-lg leading-relaxed text-muted">{sub.ringkas}</p>

			{Content ? (
				<div className="prose-fondasi mt-8">
					<Content />
				</div>
			) : (
				<div className="mt-8 rounded-xl border border-dashed border-line p-6">
					<p className="font-semibold">Materi ini sedang ditulis.</p>
					<p className="mt-2 text-sm leading-relaxed text-muted">
						Sambil menunggu, baca materi yang sudah siap, misalnya{" "}
						<Link href="/auth/login" className="text-accent underline underline-offset-4">
							Login
						</Link>
						.
					</p>
				</div>
			)}

			<nav aria-label="Materi lain" className="mt-14 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
				{prev ? (
					<Link href={`/${prev.topic.slug}/${prev.sub.slug}`} className="rounded-xl border border-line p-4 transition-colors hover:border-accent">
						<span className="text-xs text-muted">Sebelumnya</span>
						<span className="mt-1 block font-medium">{prev.sub.judul}</span>
					</Link>
				) : (
					<span />
				)}
				{next && (
					<Link href={`/${next.topic.slug}/${next.sub.slug}`} className="rounded-xl border border-line p-4 text-right transition-colors hover:border-accent">
						<span className="text-xs text-muted">Berikutnya</span>
						<span className="mt-1 block font-medium">{next.sub.judul}</span>
					</Link>
				)}
			</nav>
		</article>
	);
}
