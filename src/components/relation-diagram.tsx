"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

type Column = { name: string; tag?: string };
type Table = { name: string; columns: Column[]; footer?: string; pivot?: boolean };
/** Relasi dari kolom FK ke kolom yang dirujuk, format "tabel.kolom". */
type Link = { from: string; to: string; fromLabel: string; toLabel: string };
/** Contoh data yang dicoba dimasukkan. mark: kolom yang disorot ("tabel.kolom", atau "tabel.unique" untuk footer). */
type Attempt = { label: string; sql: string; ok: boolean; message: string; table: string; mark: string[]; link?: number };
type Mode = { key: string; label: string; note: string; tables: Table[]; links: Link[]; attempts: Attempt[] };

type Path = { d: string; labels: { x: number; y: number; text: string; anchor: "start" | "end" }[] };

const CHECK_MS = 500;

/** Diagram relasi tabel: pilih jenis relasi, lalu coba masukkan data dan lihat constraint mana yang menolaknya. */
export function RelationDiagram({ title = "Relasi tabel", modes }: { title?: string; modes: Mode[] }) {
	const [modeKey, setModeKey] = useState(modes[0].key);
	const [attemptIndex, setAttemptIndex] = useState<number | null>(null);
	const [checking, setChecking] = useState(false);
	const [paths, setPaths] = useState<Path[]>([]);
	const boxRef = useRef<HTMLDivElement>(null);
	const pathRefs = useRef<(SVGPathElement | null)[]>([]);
	const mode = modes.find((m) => m.key === modeKey) ?? modes[0];
	const attempt = attemptIndex === null ? null : mode.attempts[attemptIndex];
	const result = attempt && !checking ? attempt : null;

	// Hitung garis relasi dari posisi baris kolom. Berdampingan: garis siku lewat tengah. Bertumpuk (layar sempit): lewat sisi kiri.
	const measure = useCallback(() => {
		const box = boxRef.current;
		if (!box) return;
		const base = box.getBoundingClientRect();
		const rect = (key: string) => {
			const row = box.querySelector<HTMLElement>(`[data-col="${key}"]`);
			const table = box.querySelector<HTMLElement>(`[data-table="${key.split(".")[0]}"]`);
			if (!row || !table) return null;
			const r = row.getBoundingClientRect();
			const t = table.getBoundingClientRect();
			return { y: r.top + r.height / 2 - base.top, left: t.left - base.left, right: t.right - base.left };
		};
		const next: Path[] = [];
		mode.links.forEach((link, i) => {
			const a = rect(link.from);
			const b = rect(link.to);
			if (!a || !b) return;
			if (a.right <= b.left || b.right <= a.left) {
				const toRight = a.right <= b.left;
				const ax = toRight ? a.right : a.left;
				const bx = toRight ? b.left : b.right;
				const mx = (ax + bx) / 2;
				const dir = toRight ? 1 : -1;
				next.push({
					d: `M${ax} ${a.y} H${mx} V${b.y} H${bx}`,
					labels: [
						{ x: ax + 6 * dir, y: a.y - 6, text: link.fromLabel, anchor: toRight ? "start" : "end" },
						{ x: bx - 6 * dir, y: b.y - 6, text: link.toLabel, anchor: toRight ? "end" : "start" },
					],
				});
			} else {
				const gx = Math.min(a.left, b.left) - 8 - i * 6;
				next.push({
					d: `M${a.left} ${a.y} H${gx} V${b.y} H${b.left}`,
					labels: [
						{ x: gx - 3, y: a.y + 4, text: link.fromLabel, anchor: "end" },
						{ x: gx - 3, y: b.y + 4, text: link.toLabel, anchor: "end" },
					],
				});
			}
		});
		setPaths(next);
	}, [mode]);

	useLayoutEffect(() => {
		measure();
		const box = boxRef.current;
		if (!box) return;
		const observer = new ResizeObserver(measure);
		observer.observe(box);
		return () => observer.disconnect();
	}, [measure]);

	// Garis "tergambar" dari kolom FK ke kolom yang dirujuk setiap kali jenis relasi berganti.
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const animations = pathRefs.current
			.filter((p): p is SVGPathElement => p !== null)
			.map((p) => p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 700, easing: "ease-out" }));
		return () => animations.forEach((a) => a.cancel());
	}, [modeKey, paths.length]);

	// Setelah "dicek", tabel tujuan bergetar jika ditolak.
	useEffect(() => {
		if (!checking) return;
		const id = setTimeout(() => {
			setChecking(false);
			if (!attempt || attempt.ok || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			boxRef.current
				?.querySelector<HTMLElement>(`[data-table="${attempt.table}"]`)
				?.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], {
					duration: 320,
				});
		}, CHECK_MS);
		return () => clearTimeout(id);
	}, [checking, attempt]);

	const marked = (key: string) => (result?.mark.includes(key) ? (result.ok ? "ok" : "fail") : null);
	const markClass = (state: "ok" | "fail" | null) =>
		state === "fail"
			? "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
			: state === "ok"
				? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
				: "";

	return (
		<figure className="not-prose rounded-xl border border-line bg-surface p-4 sm:p-5">
			<figcaption className="text-xs font-semibold tracking-wide text-accent uppercase">{title}</figcaption>

			<div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Jenis relasi">
				{modes.map((m) => (
					<button
						key={m.key}
						type="button"
						aria-pressed={m.key === mode.key}
						onClick={() => {
							setModeKey(m.key);
							setAttemptIndex(null);
							setChecking(false);
						}}
						className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
							m.key === mode.key ? "border-accent bg-accent-soft text-accent" : "border-line hover:border-accent hover:text-accent"
						}`}
					>
						{m.label}
					</button>
				))}
			</div>

			<div ref={boxRef} className="relative mt-5 pl-7 sm:pl-0">
				<svg className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden>
					{paths.map((p, i) => {
						const failed = result && !result.ok && result.link === i;
						return (
							<g key={`${mode.key}-${i}`} className={failed ? "text-rose-600 dark:text-rose-400" : "text-accent"}>
								<path
									ref={(el) => {
										pathRefs.current[i] = el;
									}}
									d={p.d}
									pathLength={1}
									strokeDasharray={1}
									fill="none"
									stroke="currentColor"
									strokeWidth={1.5}
									className="transition-colors duration-300"
								/>
								{p.labels.map((l, j) => (
									<text key={j} x={l.x} y={l.y} textAnchor={l.anchor} fill="currentColor" className="font-mono text-[11px] font-semibold">
										{l.text}
									</text>
								))}
							</g>
						);
					})}
				</svg>

				<div className="flex flex-col gap-7 sm:flex-row sm:justify-between sm:gap-10">
					{mode.tables.map((t) => (
						<div
							key={t.name}
							data-table={t.name}
							className={`relative w-full overflow-hidden rounded-lg border bg-bg sm:max-w-52 sm:flex-1 ${t.pivot ? "border-dashed border-accent/70" : "border-line"}`}
						>
							<div className="border-b border-line px-3 py-1.5 font-mono text-xs font-semibold">{t.name}</div>
							<ul>
								{t.columns.map((c) => (
									<li
										key={c.name}
										data-col={`${t.name}.${c.name}`}
										className={`flex items-center justify-between gap-2 px-3 py-1.5 font-mono text-xs transition-colors duration-300 ${markClass(marked(`${t.name}.${c.name}`))}`}
									>
										<span>{c.name}</span>
										{c.tag && <span className={`text-[10px] ${c.tag.includes("PK") ? "text-accent" : "text-muted"}`}>{c.tag}</span>}
									</li>
								))}
							</ul>
							{t.footer && (
								<div className={`border-t border-line px-3 py-1.5 font-mono text-[10px] text-muted transition-colors duration-300 ${markClass(marked(`${t.name}.unique`))}`}>
									{t.footer}
								</div>
							)}
						</div>
					))}
				</div>
			</div>

			<p className="mt-4 text-sm leading-relaxed text-muted">{mode.note}</p>

			<div className="mt-4 border-t border-line pt-4">
				<p className="text-xs font-semibold tracking-wide text-accent uppercase">Coba masukkan data</p>
				<div className="mt-2.5 flex flex-wrap gap-2">
					{mode.attempts.map((a, i) => (
						<button
							key={a.label}
							type="button"
							onClick={() => {
								setAttemptIndex(i);
								setChecking(true);
							}}
							className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
								i === attemptIndex ? "border-accent text-accent" : "border-line hover:border-accent hover:text-accent"
							}`}
						>
							{a.label}
						</button>
					))}
				</div>
				<div className="mt-3 min-h-[4.5rem] rounded-lg bg-bg p-3" aria-live="polite">
					{attempt ? (
						<>
							<code className="block font-mono text-xs leading-relaxed break-words">{attempt.sql}</code>
							<p
								className={`mt-2 text-sm leading-relaxed ${
									checking ? "text-muted" : attempt.ok ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"
								}`}
							>
								{checking ? "Database mengecek constraint…" : `${attempt.ok ? "✓" : "✕"} ${attempt.message}`}
							</p>
						</>
					) : (
						<p className="text-sm leading-relaxed text-muted">Pilih salah satu data di atas untuk dimasukkan ke tabel.</p>
					)}
				</div>
			</div>
		</figure>
	);
}
