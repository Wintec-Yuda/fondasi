import Link from "next/link";
import { LevelBadge } from "@/components/level-badge";
import { levelInfo, topics, totalReady, totalSubtopics, type Level } from "@/content/topics";

const pageSections = [
	{ title: "5W1H", body: "Apa, kenapa, kapan, di mana, siapa, dan bagaimana, dalam bahasa yang lugas." },
	{ title: "Alur", body: "Langkah demi langkah dari browser ke server ke database, termasuk saat gagal." },
	{ title: "Pilihan terbaik", body: "Rekomendasi yang jelas beserta alasannya, bukan sekadar daftar opsi." },
	{ title: "Kesalahan umum", body: "Celah yang paling sering muncul, termasuk di kode buatan AI." },
	{ title: "Minta ke AI", body: "Contoh prompt yang menyebut aturan pentingnya, siap disalin." },
	{ title: "Cek hasil AI", body: "Checklist untuk me-review kode yang ditulis AI sebelum dipakai." },
	{ title: "Latihan", body: "Potongan kode yang terlihat benar tapi bercelah. Temukan masalahnya." },
	{ title: "Sumber", body: "Setiap rekomendasi merujuk OWASP, MDN, RFC, atau dokumentasi resmi." },
];

export default function Home() {
	return (
		<div className="max-w-3xl">
			<p className="text-sm font-medium text-accent">Fondasi</p>
			<h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Fundamental untuk vibe coding.</h1>
			<p className="mt-5 text-lg leading-relaxed text-muted">
				AI bisa menulis kodenya, tapi kamu yang harus paham fondasinya. Fondasi menjelaskan hal mendasar dalam membuat website dan aplikasi, mulai dari
				login sampai deployment: apa itu, kenapa perlu, kapan dipakai, dan pilihan terbaiknya. Setiap halaman juga menunjukkan cara meminta ke AI dan
				cara memeriksa hasilnya.
			</p>
			<div className="mt-7 flex flex-wrap gap-3">
				<Link href="/auth/login" className="rounded-lg bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85">
					Mulai dari Login
				</Link>
				<Link href="/auth" className="rounded-lg border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent">
					Lihat topik Auth
				</Link>
			</div>

			<h2 className="mt-16 text-xl font-semibold tracking-tight">Isi setiap halaman</h2>
			<ol className="mt-5 grid gap-3 sm:grid-cols-2">
				{pageSections.map((section, i) => (
					<li key={section.title} className="rounded-xl border border-line bg-surface p-4">
						<p className="text-sm font-semibold">
							<span className="mr-2 font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
							{section.title}
						</p>
						<p className="mt-1.5 text-sm leading-relaxed text-muted">{section.body}</p>
					</li>
				))}
			</ol>

			<h2 className="mt-16 text-xl font-semibold tracking-tight">Label tingkat</h2>
			<ul className="mt-4 space-y-2">
				{(Object.keys(levelInfo) as Level[]).map((l) => (
					<li key={l} className="flex items-center gap-3 text-sm text-muted">
						<LevelBadge level={l} />
						{levelInfo[l].description}
					</li>
				))}
			</ul>

			<div className="mt-16 flex items-baseline justify-between gap-4">
				<h2 className="text-xl font-semibold tracking-tight">Semua topik</h2>
				<p className="font-mono text-xs text-muted">
					{totalReady}/{totalSubtopics} subtopik siap
				</p>
			</div>
			<ul className="mt-5 grid gap-3 sm:grid-cols-2">
				{topics.map((t) => {
					const ready = t.subtopics.filter((s) => s.ready).length;
					return (
						<li key={t.slug}>
							<Link href={`/${t.slug}`} className="block h-full rounded-xl border border-line bg-surface p-4 transition-colors hover:border-accent">
								<p className="flex items-center justify-between gap-3">
									<span className="font-semibold">{t.title}</span>
									<span className="font-mono text-xs text-muted">
										{ready}/{t.subtopics.length}
									</span>
								</p>
								<p className="mt-1.5 text-sm leading-relaxed text-muted">{t.summary}</p>
							</Link>
						</li>
					);
				})}
			</ul>
		</div>
	);
}
