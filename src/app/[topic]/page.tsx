import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AreaBadge, LevelBadge, SoonBadge } from "@/components/level-badge";
import { PageSkeleton } from "@/components/skeleton";
import { aiRules } from "@/content/ai-rules";
import { findTopic, topics } from "@/content/topics";

export function generateStaticParams() {
	return topics.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[topic]">): Promise<Metadata> {
	const topic = findTopic((await params).topic);
	return topic ? { title: topic.title, description: topic.summary } : {};
}

// params dibaca di dalam Suspense supaya kerangka halaman bisa di-prefetch sekali untuk semua link.
export default function TopicPage({ params }: PageProps<"/[topic]">) {
	return (
		<Suspense fallback={<PageSkeleton />}>
			<TopicContent params={params} />
		</Suspense>
	);
}

async function TopicContent({ params }: { params: PageProps<"/[topic]">["params"] }) {
	const topic = findTopic((await params).topic);
	if (!topic) notFound();
	const hasRules = topic.slug in aiRules;

	return (
		<div className="max-w-3xl">
			<nav aria-label="Lokasi" className="text-sm text-muted">
				<Link href="/" className="hover:text-fg">
					Beranda
				</Link>
			</nav>
			<h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{topic.title}</h1>
			<p className="mt-3 text-lg leading-relaxed text-muted">{topic.summary}</p>

			{hasRules && (
				<div className="mt-8 flex flex-col gap-3 rounded-xl border border-line bg-accent-soft p-4 sm:flex-row sm:items-center sm:justify-between">
					<div>
						<p className="font-semibold">Aturan AI untuk topik ini</p>
						<p className="mt-1 text-sm text-muted">Claude Code: simpan di .claude/rules/. Alat lain: simpan di docs/, lalu sebutkan di AGENTS.md. Ambil yang dibutuhkan saja.</p>
					</div>
					<a
						href={`/ai-rules/${topic.slug}.md`}
						download
						className="shrink-0 rounded-lg bg-fg px-4 py-2 text-center text-sm font-medium text-bg transition-opacity hover:opacity-85"
					>
						Unduh aturan
					</a>
				</div>
			)}

			<ol className="mt-8 divide-y divide-line border-y border-line">
				{topic.subtopics.map((s, i) => (
					<li key={s.slug}>
						<Link href={`/${topic.slug}/${s.slug}`} className="group flex gap-4 py-4">
							<span className="w-6 shrink-0 pt-0.5 font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
							<span className="min-w-0 flex-1">
								<span className="flex flex-wrap items-center gap-2">
									<span className={`font-semibold ${s.ready ? "group-hover:text-accent" : "text-muted"}`}>{s.title}</span>
									<LevelBadge level={s.level} small />
									<AreaBadge areas={s.areas} small />
									{!s.ready && <SoonBadge small />}
								</span>
								<span className="mt-1 block text-sm leading-relaxed text-muted">{s.summary}</span>
							</span>
						</Link>
					</li>
				))}
			</ol>
		</div>
	);
}
