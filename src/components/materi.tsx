// Komponen yang dipakai di dalam file MDX materi.
import type { ReactNode } from "react";

/* ── 5W1H ── */

export function W5H({ children }: { children: ReactNode }) {
	return <dl className="not-prose grid gap-3 sm:grid-cols-2">{children}</dl>;
}

export function W({ q, children }: { q: string; children: ReactNode }) {
	return (
		<div className="rounded-xl border border-line bg-surface p-4">
			<dt className="text-xs font-semibold tracking-wide text-accent uppercase">{q}</dt>
			<dd className="mt-1.5 text-[0.9375rem] leading-relaxed">{children}</dd>
		</div>
	);
}

/* ── Alur ── */

type Step = { dari: string; ke?: string; teks: string; gagal?: boolean };

export function Alur({ langkah }: { langkah: Step[] }) {
	return (
		<ol className="not-prose space-y-2">
			{langkah.map((s, i) => (
				<li
					key={i}
					className={`flex gap-3 rounded-xl border p-3 ${s.gagal ? "border-rose-300 bg-rose-50/60 dark:border-rose-900 dark:bg-rose-950/30" : "border-line bg-surface"}`}
				>
					<span
						className={`grid size-6 shrink-0 place-items-center rounded-full font-mono text-xs ${s.gagal ? "bg-rose-600 text-white" : "bg-fg text-bg"}`}
					>
						{s.gagal ? "!" : i + 1}
					</span>
					<div className="min-w-0">
						<p className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted">
							<span className="rounded border border-line px-1.5 py-px">{s.dari}</span>
							{s.ke && (
								<>
									<span aria-label="ke">→</span>
									<span className="rounded border border-line px-1.5 py-px">{s.ke}</span>
								</>
							)}
						</p>
						<p className="mt-1 text-[0.9375rem] leading-relaxed">{s.teks}</p>
					</div>
				</li>
			))}
		</ol>
	);
}

/* ── Callout ── */

const calloutStyle = {
	terbaik: { label: "Pilihan terbaik", cls: "border-emerald-300 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/30" },
	salah: { label: "Kesalahan umum", cls: "border-rose-300 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30" },
	info: { label: "Catatan", cls: "border-line bg-surface" },
} as const;

export function Callout({ jenis = "info", judul, children }: { jenis?: keyof typeof calloutStyle; judul?: string; children: ReactNode }) {
	const s = calloutStyle[jenis];
	return (
		<div className={`rounded-xl border p-4 ${s.cls}`}>
			<p className="text-sm font-semibold">{judul ?? s.label}</p>
			<div className="prose-fondasi mt-2 text-[0.9375rem]">{children}</div>
		</div>
	);
}

/* ── Sumber ── */

export function Sumber({ daftar }: { daftar: { judul: string; url: string }[] }) {
	return (
		<ul className="not-prose space-y-1.5 text-[0.9375rem]">
			{daftar.map((s) => (
				<li key={s.url}>
					<a href={s.url} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4">
						{s.judul}
					</a>
				</li>
			))}
		</ul>
	);
}
