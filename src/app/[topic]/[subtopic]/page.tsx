import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AreaBadge, LevelBadge, SoonBadge } from "@/components/level-badge";
import { PageSkeleton } from "@/components/skeleton";
import { contentRegistry } from "@/content/registry";
import { findSubtopic, topics } from "@/content/topics";

const readingOrder = topics.flatMap((topic) => topic.subtopics.map((subtopic) => ({ topic, subtopic })));

export function generateStaticParams() {
	return readingOrder.map(({ topic, subtopic }) => ({ topic: topic.slug, subtopic: subtopic.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[topic]/[subtopic]">): Promise<Metadata> {
	const { topic, subtopic } = await params;
	const found = findSubtopic(topic, subtopic);
	return found ? { title: `${found.subtopic.title} — ${found.topic.title}`, description: found.subtopic.summary } : {};
}

// params dibaca di dalam Suspense supaya kerangka halaman bisa di-prefetch sekali untuk semua link.
export default function SubtopicPage({ params }: PageProps<"/[topic]/[subtopic]">) {
	return (
		<Suspense fallback={<PageSkeleton />}>
			<Subtopic params={params} />
		</Suspense>
	);
}

async function Subtopic({ params }: { params: PageProps<"/[topic]/[subtopic]">["params"] }) {
	const slugs = await params;
	const found = findSubtopic(slugs.topic, slugs.subtopic);
	if (!found) notFound();
	const { topic, subtopic } = found;

	const key = `${topic.slug}/${subtopic.slug}`;
	const Content = contentRegistry[key] ?? null;
	if (Boolean(Content) !== Boolean(subtopic.ready)) {
		throw new Error(`Subtopik ${key}: penanda "ready" di topics.ts tidak cocok dengan registry.ts`);
	}

	const index = readingOrder.findIndex((item) => item.topic.slug === topic.slug && item.subtopic.slug === subtopic.slug);
	const prev = readingOrder[index - 1];
	const next = readingOrder[index + 1];

	return (
		<article className="max-w-3xl">
			<nav aria-label="Lokasi" className="flex flex-wrap gap-1.5 text-sm text-muted">
				<Link href="/" className="hover:text-fg">
					Beranda
				</Link>
				<span aria-hidden>/</span>
				<Link href={`/${topic.slug}`} className="hover:text-fg">
					{topic.title}
				</Link>
			</nav>
			<div className="mt-3 flex flex-wrap items-center gap-3">
				<h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{subtopic.title}</h1>
				<LevelBadge level={subtopic.level} />
				<AreaBadge areas={subtopic.areas} />
				{!subtopic.ready && <SoonBadge />}
			</div>
			<p className="mt-3 text-lg leading-relaxed text-muted">{subtopic.summary}</p>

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
					<Link href={`/${prev.topic.slug}/${prev.subtopic.slug}`} className="rounded-xl border border-line p-4 transition-colors hover:border-accent">
						<span className="text-xs text-muted">Sebelumnya</span>
						<span className="mt-1 block font-medium">{prev.subtopic.title}</span>
					</Link>
				) : (
					<span />
				)}
				{next && (
					<Link href={`/${next.topic.slug}/${next.subtopic.slug}`} className="rounded-xl border border-line p-4 text-right transition-colors hover:border-accent">
						<span className="text-xs text-muted">Berikutnya</span>
						<span className="mt-1 block font-medium">{next.subtopic.title}</span>
					</Link>
				)}
			</nav>
		</article>
	);
}
