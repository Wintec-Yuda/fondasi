"use client";

import { useState } from "react";

type Kind = "loading" | "empty" | "error" | "success";
type State = { kind: Kind; label: string; title?: string; body?: string; action?: string; items?: { name: string; meta: string }[] };

/** Satu layar dengan beberapa state. Klik tombol state untuk melihat tampilannya di bingkai ponsel. */
export function ScreenStates({ title = "State layar", screen, states }: { title?: string; screen: string; states: State[] }) {
	const [index, setIndex] = useState(0);
	const state = states[index];

	return (
		<figure className="not-prose rounded-xl border border-line bg-surface p-4 sm:p-5">
			<figcaption className="text-xs font-semibold tracking-wide text-accent uppercase">{title}</figcaption>

			<div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Pilih state">
				{states.map((s, i) => (
					<button
						key={s.label}
						type="button"
						aria-pressed={i === index}
						onClick={() => setIndex(i)}
						className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
							i === index ? "border-accent bg-accent-soft text-accent" : "border-line hover:border-accent hover:text-accent"
						}`}
					>
						{s.label}
					</button>
				))}
			</div>

			<div className="mt-4 flex justify-center">
				<div className="w-full max-w-64 overflow-hidden rounded-2xl border border-line bg-bg">
					<div className="border-b border-line px-3 py-2 text-xs font-semibold">{screen}</div>
					<div className="min-h-56 p-3" aria-live="polite">
						{state.kind === "loading" && (
							<ul className="space-y-2" aria-label="Memuat">
								{[0, 1, 2].map((i) => (
									<li key={i} className="flex animate-pulse gap-2.5">
										<span className="size-10 shrink-0 rounded-md bg-line" />
										<span className="flex-1 space-y-1.5 pt-1">
											<span className="block h-2.5 w-3/4 rounded bg-line" />
											<span className="block h-2.5 w-1/3 rounded bg-line" />
										</span>
									</li>
								))}
							</ul>
						)}
						{state.kind === "success" && (
							<ul className="space-y-2">
								{state.items?.map((item) => (
									<li key={item.name} className="flex items-center gap-2.5">
										<span className="size-10 shrink-0 rounded-md bg-accent-soft" />
										<span className="min-w-0">
											<span className="block truncate text-xs font-medium">{item.name}</span>
											<span className="block text-[11px] text-muted">{item.meta}</span>
										</span>
									</li>
								))}
							</ul>
						)}
						{(state.kind === "empty" || state.kind === "error") && (
							<div className="flex min-h-50 flex-col items-center justify-center text-center">
								<span
									aria-hidden
									className={`grid size-9 place-items-center rounded-full text-sm font-semibold ${
										state.kind === "error" ? "bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400" : "bg-accent-soft text-accent"
									}`}
								>
									{state.kind === "error" ? "!" : "+"}
								</span>
								<p className="mt-2.5 text-xs font-semibold">{state.title}</p>
								<p className="mt-1 text-[11px] leading-relaxed text-muted">{state.body}</p>
								{state.action && <span className="mt-3 rounded-md bg-fg px-2.5 py-1 text-[11px] font-medium text-bg">{state.action}</span>}
							</div>
						)}
					</div>
				</div>
			</div>
		</figure>
	);
}
