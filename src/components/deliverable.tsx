"use client";

import { useState } from "react";

/** Lebih panjang dari ini, isinya dilipat dulu. */
const FOLDED_LINES = 20;

/** Contoh dokumen hasil sebuah langkah Core. Bisa disalin sebagai templat lalu diberikan ke AI. */
export function Deliverable({ title = "Contoh hasil", file, text }: { title?: string; file?: string; text: string }) {
	const [copied, setCopied] = useState(false);
	const [open, setOpen] = useState(false);
	const clean = text.trim();
	const lineCount = clean.split("\n").length;
	const long = lineCount > FOLDED_LINES;
	return (
		<figure className="not-prose overflow-hidden rounded-xl border border-line bg-surface">
			<div className="flex items-center justify-between gap-3 px-4 py-3">
				<figcaption className="flex min-w-0 flex-col gap-0.5">
					<span className="text-xs font-semibold tracking-wide text-accent uppercase">{title}</span>
					{file && <span className="font-mono break-all text-xs text-muted">{file}</span>}
				</figcaption>
				<button
					type="button"
					onClick={async () => {
						await navigator.clipboard.writeText(clean);
						setCopied(true);
						setTimeout(() => setCopied(false), 1600);
					}}
					className="shrink-0 rounded-md border border-line px-2.5 py-1 text-xs font-medium transition-colors hover:border-accent hover:text-accent"
				>
					{copied ? "Tersalin" : "Salin templat"}
				</button>
			</div>
			<pre className={`${long && !open ? "max-h-96" : ""} overflow-auto border-t border-line bg-bg p-4 font-mono text-xs leading-relaxed sm:text-[0.8125rem]`}>{clean}</pre>
			{long && (
				<button
					type="button"
					aria-expanded={open}
					onClick={() => setOpen((o) => !o)}
					className="w-full border-t border-line px-4 py-2.5 text-xs font-medium transition-colors hover:text-accent"
				>
					{open ? "Lipat" : `Lihat semua (${lineCount} baris)`}
				</button>
			)}
		</figure>
	);
}
