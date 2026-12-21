import Link from "next/link";

export default function NotFound() {
	return (
		<div className="max-w-3xl">
			<p className="font-mono text-sm text-accent">404</p>
			<h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Halaman tidak ditemukan.</h1>
			<p className="mt-3 text-lg leading-relaxed text-muted">Alamatnya mungkin salah ketik, atau materinya sudah dipindah. Coba cari lewat daftar topik.</p>
			<Link href="/" className="mt-6 inline-block rounded-lg bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85">
				Kembali ke beranda
			</Link>
		</div>
	);
}
