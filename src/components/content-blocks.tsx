// Komponen yang dipakai di dalam file MDX materi.
import type { ReactNode } from "react";

/* ── 5W1H ── */

export function FiveWOneH({ children }: { children: ReactNode }) {
	return <dl className="not-prose grid gap-3 sm:grid-cols-2">{children}</dl>;
}

export function Question({ label, children }: { label: string; children: ReactNode }) {
	return (
		<div className="rounded-xl border border-line bg-surface p-4">
			<dt className="text-xs font-semibold tracking-wide text-accent uppercase">{label}</dt>
			<dd className="mt-1.5 text-[0.9375rem] leading-relaxed">{children}</dd>
		</div>
	);
}

/* ── Alur ── */

type FlowStep = { from: string; to?: string; text: string; failed?: boolean };

export function Flow({ steps }: { steps: FlowStep[] }) {
	return (
		<ol className="not-prose space-y-2">
			{steps.map((step, i) => (
				<li
					key={i}
					className={`flex gap-3 rounded-xl border p-3 ${step.failed ? "border-rose-300 bg-rose-50/60 dark:border-rose-900 dark:bg-rose-950/30" : "border-line bg-surface"}`}
				>
					<span
						className={`grid size-6 shrink-0 place-items-center rounded-full font-mono text-xs ${step.failed ? "bg-rose-600 text-white" : "bg-fg text-bg"}`}
					>
						{step.failed ? "!" : i + 1}
					</span>
					<div className="min-w-0">
						<p className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted">
							<span className="rounded border border-line px-1.5 py-px">{step.from}</span>
							{step.to && (
								<>
									<span aria-label="ke">→</span>
									<span className="rounded border border-line px-1.5 py-px">{step.to}</span>
								</>
							)}
						</p>
						<p className="mt-1 text-[0.9375rem] leading-relaxed">{step.text}</p>
					</div>
				</li>
			))}
		</ol>
	);
}

/* ── Callout ── */

const calloutStyles = {
	best: { label: "Pilihan terbaik", className: "border-emerald-300 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/30" },
	mistake: { label: "Kesalahan umum", className: "border-rose-300 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30" },
	note: { label: "Catatan", className: "border-line bg-surface" },
} as const;

export function Callout({ type = "note", title, children }: { type?: keyof typeof calloutStyles; title?: string; children: ReactNode }) {
	const style = calloutStyles[type];
	return (
		<div className={`rounded-xl border p-4 ${style.className}`}>
			<p className="text-sm font-semibold">{title ?? style.label}</p>
			<div className="prose-fondasi mt-2 text-[0.9375rem]">{children}</div>
		</div>
	);
}

/* ── Sumber ── */

export function Sources({ items }: { items: { title: string; url: string }[] }) {
	return (
		<ul className="not-prose space-y-1.5 text-[0.9375rem]">
			{items.map((item) => (
				<li key={item.url}>
					<a href={item.url} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4">
						{item.title}
					</a>
				</li>
			))}
		</ul>
	);
}
