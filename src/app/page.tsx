import Link from "next/link";
import { AreaBadge, LevelBadge } from "@/components/level-badge";
import { areaInfo, levelInfo, topics, totalReady, totalSubtopics, type Area, type Level } from "@/content/topics";

const pageSections = [
	{ title: "Pakai yang mana", body: "Pilihan cepat per situasi, termasuk untuk Laravel, Next.js, NestJS, dan Go." },
	{ title: "Bagian utama", body: "Bentuknya mengikuti isi kartunya. Lima bentuknya ada di bawah." },
	{ title: "Contoh hasil", body: "Dokumen atau kode yang bisa disalin. Hanya ada di kartu yang membutuhkannya." },
	{ title: "Wajib dan jangan", body: "Aturan penting dalam satu baris, tanpa paragraf panjang." },
	{ title: "Prompt AI", body: "Prompt yang sudah menyebut aturannya, tinggal salin." },
	{ title: "Sumber", body: "Rujukan OWASP, MDN, RFC, atau dokumentasi resmi." },
];

const mainShapes = [
	{ title: "Alur beranimasi", body: "Apa yang terjadi, dari siapa ke siapa, termasuk saat gagal.", href: "/auth/login", example: "Login" },
	{ title: "Pertanyaan ya/tidak", body: "Harus pilih yang mana.", href: "/mobile/choose-app", example: "Perlu aplikasi atau tidak" },
	{ title: "Contoh tampilan", body: "Seharusnya terlihat seperti apa.", href: "/ui/visual-hierarchy", example: "Susunan & penekanan" },
	{ title: "Salah dan benar", body: "Kodenya ditulis bagaimana.", href: "/security/sql-injection", example: "SQL injection" },
	{ title: "Langkah kerja", body: "Apa yang dikerjakan lebih dulu, dan apa hasilnya.", href: "/deployment/go-live", example: "Sebelum dibuka" },
];

export default function Home() {
	return (
		<div className="max-w-3xl">
			<p className="text-sm font-medium text-accent">Fondasi</p>
			<h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Fundamental untuk vibe coding.</h1>
			<p className="mt-5 text-lg leading-relaxed text-muted">
				Contekan fundamental sebelum membuat fitur. Satu halaman per fitur, cukup dilihat sekilas: pilihannya, contohnya, yang wajib dan yang jangan, lalu
				prompt untuk AI.
			</p>
			<div className="mt-7 flex flex-wrap gap-3">
				<Link href="/core" className="rounded-lg bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85">
					Mulai dari Core
				</Link>
				<Link
					href="/auth/login"
					className="rounded-lg border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
				>
					Lihat contoh: Login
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

			<h2 className="mt-16 text-xl font-semibold tracking-tight">Lima bentuk bagian utama</h2>
			<ul className="mt-4 divide-y divide-line">
				{mainShapes.map((shape) => (
					<li key={shape.title} className="grid gap-1 py-2.5 text-sm leading-relaxed sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-4">
						<span className="font-semibold">{shape.title}</span>
						<span className="text-muted">
							{shape.body} Contoh:{" "}
							<Link href={shape.href} className="text-accent underline underline-offset-4">
								{shape.example}
							</Link>
						</span>
					</li>
				))}
			</ul>

			<h2 className="mt-16 text-xl font-semibold tracking-tight">Label tingkat</h2>
			<ul className="mt-4 space-y-2">
				{(Object.keys(levelInfo) as Level[]).map((l) => (
					<li key={l} className="flex items-center gap-3 text-sm text-muted">
						<LevelBadge level={l} />
						{levelInfo[l].description}
					</li>
				))}
			</ul>

			<h2 className="mt-16 text-xl font-semibold tracking-tight">Label bagian</h2>
			<ul className="mt-4 space-y-2">
				{(Object.keys(areaInfo) as Area[]).map((a) => (
					<li key={a} className="flex items-center gap-3 text-sm text-muted">
						<AreaBadge areas={[a]} />
						{areaInfo[a].description}
					</li>
				))}
			</ul>
			<p className="mt-3 text-sm leading-relaxed text-muted">Kartu yang menyentuh dua sisi muncul di Frontend dan Backend. Filternya ada di daftar topik.</p>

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
