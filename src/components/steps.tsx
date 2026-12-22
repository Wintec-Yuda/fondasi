import { Mistake } from "@/components/questions";

/** Langkah yang dikerjakan orang, berurutan. Setiap langkah punya hasil yang bisa dilihat sebelum lanjut. */
export function Steps({ title, items, mistake }: { title: string; items: { action: string; result: string }[]; mistake?: string }) {
	return (
		<figure className="not-prose rounded-xl border border-line bg-surface p-4 sm:p-5">
			<figcaption className="text-xs font-semibold tracking-wide text-accent uppercase">{title}</figcaption>
			<ol className="mt-4">
				{items.map((item, i) => (
					<li key={item.action} className="relative flex gap-3 pb-4 last:pb-0">
						{i < items.length - 1 && <span aria-hidden className="absolute top-6 bottom-0 left-3 border-l border-line" />}
						<span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-accent-soft font-mono text-xs font-medium text-accent">
							{i + 1}
						</span>
						<div className="min-w-0 text-sm leading-relaxed">
							<p className="font-medium">{item.action}</p>
							<p className="mt-0.5 text-muted">
								<span className="text-accent">Hasilnya:</span> {item.result}
							</p>
						</div>
					</li>
				))}
			</ol>
			{mistake && <Mistake text={mistake} />}
		</figure>
	);
}
