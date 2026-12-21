"use client";

import { useEffect, useRef, useState } from "react";

const STEP_MS = 2000;

type FlowStep = { from: string; to?: string; text: string; failed?: boolean };

/** Alur beranimasi: titik bergerak antar node, langkah berjalan otomatis sekali. Klik langkah untuk lompat ke sana. */
export function AnimatedFlow({ title, nodes, steps }: { title?: string; nodes: string[]; steps: FlowStep[] }) {
	const [active, setActive] = useState(0);
	const [playing, setPlaying] = useState(true);
	const laneRef = useRef<HTMLDivElement>(null);
	const dotRef = useRef<HTMLSpanElement>(null);
	const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
	const step = steps[active];

	// Maju ke langkah berikutnya selama masih diputar.
	useEffect(() => {
		if (!playing || active >= steps.length - 1) return;
		const id = setTimeout(() => setActive((a) => a + 1), STEP_MS);
		return () => clearTimeout(id);
	}, [active, playing, steps.length]);

	// Gerakkan titik dari node asal ke node tujuan. Posisi dalam persen supaya tetap pas saat layar berubah ukuran.
	useEffect(() => {
		const lane = laneRef.current;
		const dot = dotRef.current;
		if (!lane || !dot) return;
		const center = (name: string) => {
			const el = nodeRefs.current[nodes.indexOf(name)];
			return el ? `${((el.offsetLeft + el.offsetWidth / 2) / lane.offsetWidth) * 100}%` : "0%";
		};
		const from = center(step.from);
		const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const frames = step.to
			? [{ left: from }, { left: center(step.to) }]
			: [
					{ left: from, transform: "scale(1)" },
					{ left: from, transform: "scale(1.8)" },
					{ left: from, transform: "scale(1)" },
				];
		const animation = dot.animate(frames, { duration: reduceMotion ? 0 : 900, easing: "ease-in-out", fill: "forwards" });
		return () => animation.cancel();
	}, [step, nodes]);

	return (
		<figure className="not-prose rounded-xl border border-line bg-surface p-4 sm:p-5">
			<div className="flex items-center justify-between gap-3">
				<figcaption className="text-xs font-semibold tracking-wide text-accent uppercase">{title ?? "Alur"}</figcaption>
				<button
					type="button"
					onClick={() => {
						setActive(0);
						setPlaying(true);
					}}
					className="rounded-md border border-line px-2.5 py-1 text-xs font-medium transition-colors hover:border-accent hover:text-accent"
				>
					Putar ulang
				</button>
			</div>

			<div ref={laneRef} className="relative mt-5 flex justify-between" aria-hidden>
				<span className="absolute top-1/2 right-12 left-12 border-t border-dashed border-line" />
				{nodes.map((name, i) => {
					const on = name === step.from || name === step.to;
					return (
						<div
							key={name}
							ref={(el) => {
								nodeRefs.current[i] = el;
							}}
							className={`relative z-10 w-24 rounded-lg border px-1 py-2 text-center text-xs font-medium transition-colors duration-300 sm:w-28 sm:text-sm ${
								on ? "border-accent bg-accent-soft text-accent" : "border-line bg-bg"
							}`}
						>
							{name}
						</div>
					);
				})}
				<span
					ref={dotRef}
					className={`absolute top-1/2 -mt-1.5 -ml-1.5 size-3 rounded-full transition-colors ${step.failed ? "bg-rose-600" : "bg-accent"}`}
				/>
			</div>

			<ol className="mt-5 space-y-1">
				{steps.map((s, i) => (
					<li key={i}>
						<button
							type="button"
							onClick={() => {
								setPlaying(false);
								setActive(i);
							}}
							aria-current={i === active ? "step" : undefined}
							className={`flex w-full gap-3 rounded-lg px-2.5 py-1.5 text-left text-sm leading-relaxed transition-colors ${
								i === active ? (s.failed ? "bg-rose-50 dark:bg-rose-950/40" : "bg-accent-soft") : "text-muted hover:bg-bg"
							}`}
						>
							<span className={`w-4 shrink-0 font-mono text-xs leading-6 ${s.failed ? "text-rose-600 dark:text-rose-400" : ""}`}>{s.failed ? "!" : i + 1}</span>
							<span className={s.failed && i === active ? "text-rose-700 dark:text-rose-300" : ""}>{s.text}</span>
						</button>
					</li>
				))}
			</ol>
		</figure>
	);
}

/** Prompt untuk AI: tersembunyi dulu, bisa dilihat atau langsung disalin. */
export function AiPrompt({ text, title = "Prompt AI" }: { text: string; title?: string }) {
	const [open, setOpen] = useState(false);
	const [copied, setCopied] = useState(false);
	const clean = text.trim();
	return (
		<div className="not-prose overflow-hidden rounded-xl border border-line bg-surface">
			<div className="flex items-center justify-between gap-3 px-4 py-3">
				<span className="text-xs font-semibold tracking-wide text-accent uppercase">{title}</span>
				<div className="flex gap-2">
					<button
						type="button"
						aria-expanded={open}
						onClick={() => setOpen((v) => !v)}
						className="rounded-md border border-line px-2.5 py-1 text-xs font-medium transition-colors hover:border-accent hover:text-accent"
					>
						{open ? "Tutup" : "Lihat"}
					</button>
					<button
						type="button"
						onClick={async () => {
							await navigator.clipboard.writeText(clean);
							setCopied(true);
							setTimeout(() => setCopied(false), 1600);
						}}
						className="rounded-md bg-fg px-2.5 py-1 text-xs font-medium text-bg transition-opacity hover:opacity-85"
					>
						{copied ? "Tersalin" : "Salin"}
					</button>
				</div>
			</div>
			{open && <pre className="overflow-x-auto border-t border-line p-4 font-mono text-[0.8125rem] leading-relaxed whitespace-pre-wrap">{clean}</pre>}
		</div>
	);
}
