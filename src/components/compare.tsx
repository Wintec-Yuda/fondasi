import type { ReactNode } from "react";

type Side = { code: string; note: string };

/** Salah dan benar berdampingan, untuk kode, SQL, atau isi respons. */
export function Compare({ title, bad, good, points }: { title: string; bad: Side; good: Side; points?: string[] }) {
	return (
		<BeforeAfter
			title={title}
			points={points}
			bad={{ content: <Code text={bad.code} />, note: bad.note }}
			good={{ content: <Code text={good.code} />, note: good.note }}
		/>
	);
}

/** Dasar semua perbandingan: contoh yang salah di kiri, yang benar di kanan. Di HP disusun ke bawah. */
export function BeforeAfter({
	title,
	bad,
	good,
	points,
	labels = ["Salah", "Benar"],
	children,
}: {
	title: string;
	bad: { content: ReactNode; note: string };
	good: { content: ReactNode; note: string };
	points?: string[];
	labels?: [string, string];
	children?: ReactNode;
}) {
	return (
		<figure className="not-prose rounded-xl border border-line bg-surface p-4 sm:p-5">
			<figcaption className="text-xs font-semibold tracking-wide text-accent uppercase">{title}</figcaption>
			{children}
			<div className="mt-4 grid gap-4 sm:grid-cols-2 sm:grid-rows-[auto_1fr_auto] sm:gap-y-0">
				<Panel mark="✕" label={labels[0]} className="text-rose-700 dark:text-rose-400" {...bad} />
				<Panel mark="✓" label={labels[1]} className="text-emerald-700 dark:text-emerald-400" {...good} />
			</div>
			{points && (
				<ul className="mt-4 space-y-1.5 border-t border-line pt-3">
					{points.map((point) => (
						<li key={point} className="flex gap-2.5 text-sm leading-relaxed">
							<span aria-hidden className="text-accent">
								•
							</span>
							<span>{point}</span>
						</li>
					))}
				</ul>
			)}
		</figure>
	);
}

function Panel({ mark, label, className, content, note }: { mark: string; label: string; className: string; content: ReactNode; note: string }) {
	return (
		<div className="min-w-0 sm:row-span-3 sm:grid sm:grid-rows-subgrid">
			<p className={`text-xs font-semibold ${className}`}>
				<span aria-hidden className="mr-1.5">
					{mark}
				</span>
				{label}
			</p>
			<div className="mt-2 min-w-0">{content}</div>
			<p className="mt-2 text-sm leading-relaxed text-muted">{note}</p>
		</div>
	);
}

function Code({ text }: { text: string }) {
	return (
		<pre
			tabIndex={0}
			className="h-full overflow-x-auto rounded-lg border border-line bg-bg p-3 font-mono text-xs leading-relaxed [font-variant-ligatures:none]"
		>
			{text.trim()}
		</pre>
	);
}
