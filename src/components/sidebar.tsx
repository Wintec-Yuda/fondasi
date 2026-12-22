"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { areaInfo, topics, type Area } from "@/content/topics";

function normalize(s: string) {
	return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

type AreaFilter = Area | "all";

const areaFilters: { value: AreaFilter; label: string }[] = [
	{ value: "all", label: "Semua" },
	...(Object.keys(areaInfo) as Area[]).map((value) => ({ value, label: areaInfo[value].label })),
];

type NavProps = { area: AreaFilter; onAreaChange: (area: AreaFilter) => void; onNavigate?: () => void };

function Nav({ area, onAreaChange, onNavigate }: NavProps) {
	const pathname = usePathname();
	const searchId = useId();
	const [query, setQuery] = useState("");
	const q = normalize(query.trim());

	const filtered = useMemo(() => {
		return topics
			.map((t) => {
				const topicMatches = normalize(t.title).includes(q);
				return {
					...t,
					subtopics: t.subtopics.filter(
						(s) => (area === "all" || s.areas.includes(area)) && (topicMatches || normalize(`${s.title} ${s.summary}`).includes(q)),
					),
				};
			})
			.filter((t) => t.subtopics.length > 0);
	}, [q, area]);

	return (
		<nav aria-label="Topik">
			<label htmlFor={searchId} className="sr-only">
				Cari topik
			</label>
			<input
				id={searchId}
				type="search"
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				placeholder="Cari topik, misalnya csrf"
				className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm outline-none placeholder:text-muted focus:border-accent"
			/>
			<div role="group" aria-label="Saring menurut bagian" className="mt-3 flex rounded-lg border border-line p-0.5">
				{areaFilters.map((f) => (
					<button
						key={f.value}
						type="button"
						aria-pressed={area === f.value}
						onClick={() => onAreaChange(f.value)}
						className={`flex-auto rounded-md px-1.5 py-2 text-xs font-medium transition-colors lg:py-1 ${
							area === f.value ? "bg-accent-soft text-accent" : "text-muted hover:text-fg"
						}`}
					>
						{f.label}
					</button>
				))}
			</div>
			{filtered.length === 0 && <p className="mt-4 text-sm text-muted">Tidak ada topik yang cocok.</p>}
			<ul className="mt-5 space-y-5">
				{filtered.map((t) => {
					const topicHref = `/${t.slug}`;
					return (
						<li key={t.slug}>
							<Link
								href={topicHref}
								onClick={onNavigate}
								className={`text-sm font-semibold transition-colors ${pathname === topicHref ? "text-accent" : "hover:text-accent"}`}
							>
								{t.title}
							</Link>
							<ul className="mt-1.5 space-y-px border-l border-line">
								{t.subtopics.map((s) => {
									const href = `/${t.slug}/${s.slug}`;
									const active = pathname === href;
									return (
										<li key={s.slug}>
											<Link
												href={href}
												onClick={onNavigate}
												aria-current={active ? "page" : undefined}
												className={`-ml-px flex items-center justify-between gap-2 border-l py-1 pr-1 pl-3 text-sm transition-colors ${
													active ? "border-accent font-medium text-accent" : "border-transparent text-muted hover:border-muted hover:text-fg"
												}`}
											>
												<span>{s.title}</span>
												{!s.ready && <span className="text-[10px] text-muted/70">segera</span>}
											</Link>
										</li>
									);
								})}
							</ul>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}

export function Sidebar() {
	const [open, setOpen] = useState(false);
	// Disimpan di sini supaya pilihan tidak hilang saat pindah halaman atau menu di HP ditutup.
	const [area, setArea] = useState<AreaFilter>("all");
	const dialogRef = useRef<HTMLDialogElement>(null);

	// <dialog> bawaan browser mengurus Escape, fokus, dan isi halaman di belakangnya.
	useEffect(() => {
		const dialog = dialogRef.current;
		if (!open || !dialog) return;
		dialog.showModal();
		document.body.style.overflow = "hidden";
		return () => {
			dialog.close();
			document.body.style.overflow = "";
		};
	}, [open]);

	return (
		<>
			<aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-64 shrink-0 overflow-y-auto py-8 pr-2 lg:block">
				<Nav area={area} onAreaChange={setArea} />
			</aside>

			<button
				type="button"
				onClick={() => setOpen(true)}
				className="fixed right-4 bottom-4 z-30 rounded-full bg-fg px-4 py-2.5 text-sm font-medium text-bg shadow-lg lg:hidden"
			>
				Daftar topik
			</button>

			<dialog
				ref={dialogRef}
				aria-label="Daftar topik"
				onClose={() => setOpen(false)}
				onClick={(e) => e.target === e.currentTarget && setOpen(false)}
				className="m-0 h-dvh max-h-none w-[85%] max-w-sm overflow-y-auto bg-bg text-fg shadow-xl backdrop:bg-black/40 lg:hidden"
			>
				{open && (
					<div className="p-5">
						<div className="mb-4 flex items-center justify-between">
							<span className="font-semibold">Daftar topik</span>
							<button type="button" onClick={() => setOpen(false)} className="rounded-md px-2 py-1 text-sm text-muted hover:text-fg">
								Tutup
							</button>
						</div>
						<Nav area={area} onAreaChange={setArea} onNavigate={() => setOpen(false)} />
					</div>
				)}
			</dialog>
		</>
	);
}
