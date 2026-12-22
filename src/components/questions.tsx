"use client";

import { useState } from "react";

/** `exit` menentukan jawaban mana yang langsung sampai ke `pick`. Jawaban lainnya lanjut ke pertanyaan berikutnya. */
type Question = { ask: string; exit: "yes" | "no"; pick: string; why?: string };
type Outcome = { pick: string; why?: string };

/** Pertanyaan ya/tidak berurutan. Semua hasil langsung terlihat, dan bisa dijawab satu per satu untuk menemukan pilihanmu. */
export function Questions({
	title,
	questions,
	otherwise,
	next,
	mistake,
}: {
	title: string;
	questions: Question[];
	otherwise: Outcome;
	next?: string;
	mistake?: string;
}) {
	// Jumlah pertanyaan yang sudah dilewati, dan apakah jawabannya sudah ketemu.
	const [step, setStep] = useState(0);
	const [found, setFound] = useState(false);
	const outcome = !found ? null : step < questions.length ? questions[step] : otherwise;

	function answer(index: number, value: "yes" | "no") {
		const exits = questions[index].exit === value;
		setStep(exits ? index : index + 1);
		setFound(exits || index === questions.length - 1);
	}

	return (
		<figure className="not-prose rounded-xl border border-line bg-surface p-4 sm:p-5">
			<div className="flex items-center justify-between gap-3">
				<figcaption className="text-xs font-semibold tracking-wide text-accent uppercase">{title}</figcaption>
				<button
					type="button"
					onClick={() => {
						setStep(0);
						setFound(false);
					}}
					className="shrink-0 rounded-md border border-line px-2.5 py-1 text-xs font-medium transition-colors hover:border-accent hover:text-accent"
				>
					Ulang
				</button>
			</div>

			<ol className="mt-4 space-y-2">
				{questions.map((question, i) => {
					const current = !found && i === step;
					const chosen = found && i === step;
					const answered = i < step || chosen;
					const given = !answered ? null : chosen ? question.exit : question.exit === "yes" ? "no" : "yes";
					return (
						<li
							key={question.ask}
							className={`rounded-lg border p-3 transition-colors ${chosen ? "border-accent bg-accent-soft" : current ? "border-accent" : "border-line"}`}
						>
							<div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
								<p className="min-w-0 flex-1 basis-56 text-sm leading-relaxed font-medium">
									<span className="mr-2 font-mono text-xs text-muted">{i + 1}</span>
									{question.ask}
								</p>
								<div className="flex gap-1.5" role="group" aria-label={question.ask}>
									{(["yes", "no"] as const).map((value) => (
										<button
											key={value}
											type="button"
											aria-pressed={given === value}
											onClick={() => answer(i, value)}
											className={`min-w-14 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
												given === value ? "border-fg bg-fg text-bg" : "border-line bg-surface hover:border-accent hover:text-accent"
											}`}
										>
											{value === "yes" ? "Ya" : "Tidak"}
										</button>
									))}
								</div>
							</div>
							<Result label={question.exit === "yes" ? "Ya" : "Tidak"} outcome={question} />
						</li>
					);
				})}
				<li
					className={`rounded-lg border p-3 transition-colors ${found && step === questions.length ? "border-accent bg-accent-soft" : "border-dashed border-line"}`}
				>
					<Result label="Selain itu" outcome={otherwise} last />
				</li>
			</ol>

			<p className="sr-only" aria-live="polite">
				{outcome && `Pilihanmu: ${outcome.pick}`}
			</p>
			{next && <p className="mt-3 text-sm leading-relaxed text-muted">{next}</p>}
			{mistake && <Mistake text={mistake} />}
		</figure>
	);
}

function Result({ label, outcome, last = false }: { label: string; outcome: Outcome; last?: boolean }) {
	return (
		<p className={`text-sm leading-relaxed ${last ? "" : "mt-1.5"}`}>
			<span className="text-muted">{label} → </span>
			<span className="font-semibold text-accent">{outcome.pick}</span>
			{outcome.why && <span className="text-muted">. {outcome.why}</span>}
		</p>
	);
}

/** Baris merah di bawah: yang terjadi kalau bagian ini salah atau dilewati. */
export function Mistake({ text }: { text: string }) {
	return (
		<p className="mt-3 flex gap-2.5 rounded-lg bg-rose-50 px-3 py-2 text-sm leading-relaxed text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
			<span aria-hidden className="font-mono text-xs leading-6">
				!
			</span>
			<span>{text}</span>
		</p>
	);
}
