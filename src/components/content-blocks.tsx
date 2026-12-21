// Komponen statis yang dipakai di dalam file MDX materi.

/** Dua kolom: yang wajib dilakukan dan yang jangan dilakukan. Satu baris per poin. */
export function DoDont({ dos, donts }: { dos: string[]; donts: string[] }) {
	return (
		<div className="not-prose grid gap-3 sm:grid-cols-2">
			<List label="Wajib" items={dos} mark="✓" className="text-emerald-700 dark:text-emerald-400" />
			<List label="Jangan" items={donts} mark="✕" className="text-rose-700 dark:text-rose-400" />
		</div>
	);
}

function List({ label, items, mark, className }: { label: string; items: string[]; mark: string; className: string }) {
	return (
		<div className="rounded-xl border border-line bg-surface p-4">
			<p className={`text-xs font-semibold tracking-wide uppercase ${className}`}>{label}</p>
			<ul className="mt-2.5 space-y-1.5">
				{items.map((item) => (
					<li key={item} className="flex gap-2.5 text-sm leading-relaxed">
						<span aria-hidden className={`font-semibold ${className}`}>
							{mark}
						</span>
						<span>{item}</span>
					</li>
				))}
			</ul>
		</div>
	);
}

/** Pilihan cepat: kondisi di kiri, pilihan yang dipakai di kanan. */
export function QuickPick({ items }: { items: { when: string; use: string }[] }) {
	return (
		<div className="not-prose rounded-xl border border-line bg-surface p-4">
			<p className="text-xs font-semibold tracking-wide text-accent uppercase">Pakai yang mana</p>
			<dl className="mt-2.5 divide-y divide-line">
				{items.map((item) => (
					<div key={item.when} className="grid gap-1 py-2 text-sm leading-relaxed sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-4">
						<dt className="text-muted">{item.when}</dt>
						<dd className="font-medium [font-variant-ligatures:none]">{item.use}</dd>
					</div>
				))}
			</dl>
		</div>
	);
}

/** Sumber rujukan, ditampilkan kecil di bawah. */
export function Sources({ items }: { items: { title: string; url: string }[] }) {
	return (
		<p className="not-prose text-xs leading-relaxed text-muted">
			Sumber:{" "}
			{items.map((item, i) => (
				<span key={item.url}>
					{i > 0 && " · "}
					<a href={item.url} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-accent">
						{item.title}
					</a>
				</span>
			))}
		</p>
	);
}
