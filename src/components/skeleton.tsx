/** Placeholder yang bentuknya mirip halaman materi, tampil sebentar saat berpindah halaman. */
export function PageSkeleton() {
	return (
		<div aria-hidden className="max-w-3xl animate-pulse">
			<div className="h-4 w-40 rounded bg-line" />
			<div className="mt-4 h-9 w-2/3 rounded bg-line" />
			<div className="mt-4 h-5 w-full rounded bg-line/70" />
			<div className="mt-2 h-5 w-4/5 rounded bg-line/70" />
			<div className="mt-10 grid gap-3 sm:grid-cols-2">
				{Array.from({ length: 4 }, (_, i) => (
					<div key={i} className="h-28 rounded-xl bg-line/50" />
				))}
			</div>
		</div>
	);
}
