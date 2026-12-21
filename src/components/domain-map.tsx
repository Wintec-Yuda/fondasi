"use client";

import { useState } from "react";

type Domain = { name: string; tables: string[] };
/** Relasi dari kolom FK ke kolom yang dirujuk, format "tabel.kolom". */
type Relation = { from: string; to: string };
type Style = "monolith" | "microservices";

const styles: { key: Style; label: string }[] = [
	{ key: "monolith", label: "Monolith" },
	{ key: "microservices", label: "Microservice" },
];

/** Peta tabel per domain dengan tombol monolith ↔ microservice. Relasi antar domain berubah dari FK jadi rujukan id saja. */
export function DomainMap({
	title = "Peta ERD per domain",
	domains,
	relations,
	notes,
}: {
	title?: string;
	domains: Domain[];
	relations: Relation[];
	notes: Record<Style, string[]>;
}) {
	const [style, setStyle] = useState<Style>("monolith");
	const [active, setActive] = useState<number | null>(null);
	const micro = style === "microservices";

	const domainOf = (column: string) => domains.findIndex((d) => d.tables.includes(column.split(".")[0]));
	const rows = relations.map((r) => ({ ...r, cross: domainOf(r.from) !== domainOf(r.to) }));
	const highlighted = active === null ? [] : [rows[active].from.split(".")[0], rows[active].to.split(".")[0]];
	const inside = rows.map((r, i) => ({ ...r, i })).filter((r) => !r.cross);
	const across = rows.map((r, i) => ({ ...r, i })).filter((r) => r.cross);

	// Boleh pindah baris setelah titik, supaya nama kolom panjang tidak terpotong di tengah kata.
	const column = (name: string) => {
		const [table, col] = name.split(".");
		return (
			<>
				{table}.<wbr />
				{col}
			</>
		);
	};

	const relationRow = (r: (typeof inside)[number]) => {
		const loose = micro && r.cross;
		return (
			<li key={r.i}>
				<button
					type="button"
					onMouseEnter={() => setActive(r.i)}
					onMouseLeave={() => setActive(null)}
					onFocus={() => setActive(r.i)}
					onBlur={() => setActive(null)}
					onClick={() => setActive((a) => (a === r.i ? null : r.i))}
					className={`flex w-full items-center gap-2 rounded-md px-2 py-1 text-left font-mono text-xs transition-colors ${active === r.i ? "bg-accent-soft" : "hover:bg-bg"}`}
				>
					<span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{column(r.from)}</span>
					<span
						aria-hidden
						className={`w-6 shrink-0 border-t-2 transition-colors ${loose ? "border-dashed border-muted" : "border-accent"}`}
					/>
					<span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{column(r.to)}</span>
					<span className={`shrink-0 text-[10px] ${loose ? "text-muted" : "text-accent"}`}>{loose ? "id saja" : "FK"}</span>
				</button>
			</li>
		);
	};

	return (
		<figure className="not-prose rounded-xl border border-line bg-surface p-4 sm:p-5">
			<figcaption className="text-xs font-semibold tracking-wide text-accent uppercase">{title}</figcaption>

			<div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Bentuk arsitektur">
				{styles.map((s) => (
					<button
						key={s.key}
						type="button"
						aria-pressed={s.key === style}
						onClick={() => setStyle(s.key)}
						className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
							s.key === style ? "border-accent bg-accent-soft text-accent" : "border-line hover:border-accent hover:text-accent"
						}`}
					>
						{s.label}
					</button>
				))}
			</div>

			<div className={`mt-4 rounded-xl transition-all duration-300 ${micro ? "" : "border border-dashed border-accent/60 p-3"}`}>
				{!micro && <p className="mb-2.5 font-mono text-[10px] text-muted">1 database · semua relasi pakai FK</p>}
				<ul className={`grid grid-cols-2 sm:grid-cols-4 ${micro ? "gap-4" : "gap-2"}`}>
					{domains.map((d) => (
						<li key={d.name} className={`rounded-lg border bg-bg p-2.5 transition-all duration-300 ${micro ? "border-line" : "border-line/70"}`}>
							<p className="text-xs font-semibold">{d.name}</p>
							<p className={`font-mono text-[10px] text-muted transition-opacity ${micro ? "opacity-100" : "opacity-0"}`} aria-hidden={!micro}>
								service · db sendiri
							</p>
							<ul className="mt-1.5 flex flex-wrap gap-1">
								{d.tables.map((t) => (
									<li
										key={t}
										className={`rounded px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
											highlighted.includes(t) ? "bg-accent text-bg" : "bg-surface text-fg"
										}`}
									>
										{t}
									</li>
								))}
							</ul>
						</li>
					))}
				</ul>
			</div>

			<div className="mt-4 grid gap-4">
				<div>
					<p className="px-2 text-[11px] font-semibold text-muted">Di dalam domain</p>
					<ul className="mt-1">{inside.map(relationRow)}</ul>
				</div>
				<div>
					<p className="px-2 text-[11px] font-semibold text-muted">Antar domain</p>
					<ul className="mt-1">{across.map(relationRow)}</ul>
				</div>
			</div>

			<ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm leading-relaxed" aria-live="polite">
				{notes[style].map((n) => (
					<li key={n} className="flex gap-2">
						<span className="text-accent" aria-hidden>
							→
						</span>
						<span>{n}</span>
					</li>
				))}
			</ul>
		</figure>
	);
}
