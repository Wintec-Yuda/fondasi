"use client";

import { useState, type ReactNode } from "react";

function CopyButton({ text }: { text: string }) {
	const [copied, setCopied] = useState(false);
	return (
		<button
			type="button"
			onClick={async () => {
				await navigator.clipboard.writeText(text);
				setCopied(true);
				setTimeout(() => setCopied(false), 1600);
			}}
			className="rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium transition-colors hover:border-accent hover:text-accent"
		>
			{copied ? "Tersalin" : "Salin"}
		</button>
	);
}

/** Contoh prompt yang bisa disalin. */
export function AiPrompt({ text }: { text: string }) {
	const clean = text.trim();
	return (
		<div className="not-prose overflow-hidden rounded-xl border border-line bg-surface">
			<div className="flex items-center justify-between border-b border-line px-4 py-2">
				<span className="text-xs font-semibold tracking-wide text-accent uppercase">Contoh prompt</span>
				<CopyButton text={clean} />
			</div>
			<pre className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-relaxed whitespace-pre-wrap">{clean}</pre>
		</div>
	);
}

/** Checklist untuk memeriksa kode buatan AI. Centangnya hanya tersimpan selama halaman terbuka. */
export function AiChecklist({ items }: { items: string[] }) {
	const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));
	const count = checked.filter(Boolean).length;
	return (
		<div className="not-prose rounded-xl border border-line bg-surface p-4">
			<div className="flex items-center justify-between">
				<span className="text-xs font-semibold tracking-wide text-accent uppercase">Cek hasil AI</span>
				<span className="font-mono text-xs text-muted">
					{count}/{items.length}
				</span>
			</div>
			<ul className="mt-3 space-y-2">
				{items.map((item, i) => (
					<li key={item}>
						<label className="flex cursor-pointer gap-3 text-[0.9375rem] leading-relaxed">
							<input
								type="checkbox"
								checked={checked[i]}
								onChange={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
								className="mt-1.5 size-4 shrink-0 accent-[var(--accent)]"
							/>
							<span className={checked[i] ? "text-muted line-through" : ""}>{item}</span>
						</label>
					</li>
				))}
			</ul>
		</div>
	);
}

/** Latihan mencari celah di kode buatan AI, jawabannya disembunyikan dulu. */
export function Exercise({ question, code, children }: { question: string; code: string; children: ReactNode }) {
	const [open, setOpen] = useState(false);
	return (
		<div className="not-prose overflow-hidden rounded-xl border border-line bg-surface">
			<div className="border-b border-line px-4 py-3">
				<span className="text-xs font-semibold tracking-wide text-accent uppercase">Latihan: cek kode AI</span>
				<p className="mt-1 text-[0.9375rem] leading-relaxed">{question}</p>
			</div>
			<pre className="overflow-x-auto bg-code p-4 font-mono text-[0.8125rem] leading-relaxed">{code.trim()}</pre>
			<div className="border-t border-line px-4 py-3">
				<button
					type="button"
					aria-expanded={open}
					onClick={() => setOpen((v) => !v)}
					className="rounded-md bg-fg px-3 py-1.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
				>
					{open ? "Sembunyikan jawaban" : "Lihat jawaban"}
				</button>
				{open && <div className="prose-fondasi mt-4 text-[0.9375rem]">{children}</div>}
			</div>
		</div>
	);
}
