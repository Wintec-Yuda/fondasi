"use client";

import { useState, type ReactNode } from "react";
import { BeforeAfter } from "@/components/compare";

// Contoh tampilan sebelum dan sesudah untuk kartu UI. Isinya tiruan, jadi tombolnya hanya gambar kecuali disebut lain.

/** Bingkai ponsel kecil dengan tinggi tetap. Yang tidak muat terpotong, seperti di layar asli. */
function Phone({ title, children, footer }: { title?: string; children: ReactNode; footer?: ReactNode }) {
	return (
		<div className="mx-auto flex h-80 w-full max-w-60 flex-col overflow-hidden rounded-2xl border border-line bg-bg">
			{title && <div className="shrink-0 border-b border-line px-3 py-2 text-xs font-semibold">{title}</div>}
			<div className="min-h-0 flex-1 overflow-hidden p-3">{children}</div>
			{footer}
		</div>
	);
}

/** Kotak polos untuk contoh yang bukan satu layar penuh. */
function Box({ children }: { children: ReactNode }) {
	return <div className="flex h-full min-h-40 flex-col justify-center rounded-lg border border-line bg-bg p-4">{children}</div>;
}

const primary = "rounded-md bg-fg px-2.5 py-1.5 text-center text-xs font-medium text-bg";
const secondary = "rounded-md border border-line px-2.5 py-1.5 text-center text-xs font-medium";

export function HierarchyExample() {
	const cards = ["Status: dikirim", "Resi: JX0042", "Total: Rp 110.000", "Alamat: Bandung", "Toko: Kopi Gayo", "Dibayar: QRIS"];
	return (
		<BeforeAfter
			title="Halaman detail pesanan"
			bad={{
				content: (
					<Phone title="Pesanan 42">
						<div className="grid grid-cols-2 gap-2">
							{cards.map((card) => (
								<span key={card} className="rounded-md border border-line bg-surface px-2 py-3 text-[11px] font-semibold">
									{card}
								</span>
							))}
							{["Terima", "Bantuan", "Lacak", "Beli lagi"].map((label) => (
								<span key={label} className={primary}>
									{label}
								</span>
							))}
						</div>
					</Phone>
				),
				note: "Enam kotak sama besar, empat tombol sama warna. Semuanya harus dibaca dulu.",
			}}
			good={{
				content: (
					<Phone title="Pesanan 42">
						<p className="text-xl font-semibold tracking-tight">Sedang dikirim</p>
						<p className="mt-0.5 text-xs">JNE, resi JX0042</p>
						<p className={`mt-4 ${primary}`}>Barang sudah diterima</p>
						<div className="mt-6 space-y-1 text-[11px] text-muted">
							<p>Kopi Gayo 250 g, 2 buah</p>
							<p>Total Rp 110.000, dibayar dengan QRIS</p>
							<p>Dikirim ke Bandung</p>
						</div>
						<p className="mt-5 text-[11px] underline underline-offset-2">Butuh bantuan?</p>
					</Phone>
				),
				note: 'Pertanyaannya "pesananku sampai mana?", dan jawabannya paling besar.',
			}}
			points={["Satu tombol penuh untuk aksi utama. Bantuan cukup jadi link.", "Rincian harga dan alamat tetap ada, tapi lebih kecil dan lebih pudar."]}
		/>
	);
}

export function LayoutExample() {
	const items = ["Kopi Gayo 250 g", "Kopi Robusta 250 g", "V60 dripper", "Filter kertas", "Gilingan manual"];
	const rows = (
		<ul className="space-y-2.5">
			{items.map((item) => (
				<li key={item} className="flex items-center gap-2 text-[11px]">
					<span className="size-7 shrink-0 rounded bg-line" />
					{item}
				</li>
			))}
		</ul>
	);
	return (
		<BeforeAfter
			title="Checkout di ponsel"
			bad={{
				content: (
					<Phone title="Checkout">
						{rows}
						<p className="mt-3 text-[11px] font-semibold">Alamat pengiriman</p>
						<p className="mt-1 text-[11px] text-muted">Jl. Contoh 1, Bandung</p>
						<p className="mt-3 text-[11px] font-semibold">Catatan untuk penjual</p>
						<p className="mt-1 h-12 rounded border border-line" />
						<p className="mt-3 text-xs font-semibold">Total Rp 310.000</p>
						<p className={`mt-2 ${primary}`}>Bayar</p>
					</Phone>
				),
				note: "Dibuat di laptop dulu. Di ponsel, tombol Bayar ada di bawah sekali dan tidak terlihat.",
			}}
			good={{
				content: (
					<Phone
						title="Checkout"
						footer={
							<div className="flex shrink-0 items-center justify-between gap-2 border-t border-line bg-surface px-3 pt-2 pb-5">
								<span className="text-xs font-semibold">Rp 310.000</span>
								<span className={`${primary} px-6`}>Bayar</span>
							</div>
						}
					>
						{rows}
						<p className="mt-3 text-[11px] font-semibold">Alamat pengiriman</p>
						<p className="mt-1 text-[11px] text-muted">Jl. Contoh 1, Bandung</p>
					</Phone>
				),
				note: "Total dan tombol Bayar menempel di bawah, mudah dijangkau jempol.",
			}}
			points={[
				"Beri ruang kosong di akhir isi, supaya baris terakhir tidak tertutup tombol.",
				"Sisakan jarak dari tepi bawah (safe area), supaya tidak bertabrakan dengan garis home iPhone.",
			]}
		/>
	);
}

export function TableExample() {
	const orders = [
		{ id: "#1042", buyer: "Rani", status: "Perlu dikirim", date: "22 Des", total: "Rp 1.210.000" },
		{ id: "#1041", buyer: "Dimas", status: "Dikirim", date: "21 Des", total: "Rp 110.000" },
		{ id: "#1039", buyer: "Sari", status: "Selesai", date: "20 Des", total: "Rp 85.000" },
	];
	return (
		<BeforeAfter
			title="Daftar pesanan di ponsel"
			bad={{
				content: (
					<Phone title="Pesanan">
						<div className="grid grid-cols-8 gap-x-1 gap-y-2 text-[9px]">
							{["No", "Nama", "Status", "Tgl", "Kurir", "Resi", "Total", "Aksi"].map((head) => (
								<span key={head} className="truncate font-semibold">
									{head}
								</span>
							))}
							{orders.flatMap((order) =>
								[order.id, order.buyer, order.status, order.date, "JNE", "JX0042", order.total, "Lihat"].map((cell) => (
									<span key={order.id + cell} className="truncate">
										{cell}
									</span>
								)),
							)}
						</div>
					</Phone>
				),
				note: "Delapan kolom dipaksa muat. Hurufnya 9 piksel, dan totalnya terpotong.",
			}}
			good={{
				content: (
					<Phone title="Pesanan">
						<ul className="-my-1 divide-y divide-line">
							{orders.map((order) => (
								<li key={order.id} className="py-2.5">
									<p className="flex justify-between gap-2 text-xs font-semibold">
										<span>{order.id}</span>
										<span className={order.status === "Perlu dikirim" ? "text-accent" : "text-muted"}>{order.status}</span>
									</p>
									<p className="mt-1 flex justify-between gap-2 text-xs text-muted">
										<span>{order.date}</span>
										<span className="text-fg tabular-nums">{order.total}</span>
									</p>
								</li>
							))}
						</ul>
					</Phone>
				),
				note: "Dua baris per pesanan: nomor dan status, lalu tanggal dan total.",
			}}
			points={["Seluruh baris bisa ditekan untuk membuka detailnya. Kurir dan resi ada di sana.", "Angka rata kanan dengan lebar digit yang sama."]}
		/>
	);
}

export function TextExample() {
	return (
		<BeforeAfter
			title="Konfirmasi membatalkan pesanan"
			bad={{
				content: (
					<Box>
						<p className="text-sm font-semibold">Anda yakin?</p>
						<p className="mt-1 text-xs leading-relaxed text-muted">Anda yakin ingin membatalkan?</p>
						<div className="mt-4 flex justify-end gap-2">
							<span className={secondary}>Batal</span>
							<span className={primary}>Ya</span>
						</div>
					</Box>
				),
				note: "Tombol Batal bisa berarti batal membatalkan, atau batalkan pesanannya.",
			}}
			good={{
				content: (
					<Box>
						<p className="text-sm font-semibold">Batalkan pesanan ini?</p>
						<p className="mt-1 text-xs leading-relaxed text-muted">Uang pembeli Rp 110.000 dikembalikan. Ini tidak bisa diurungkan.</p>
						<div className="mt-4 flex justify-end gap-2">
							<span className={secondary}>Kembali</span>
							<span className="rounded-md bg-rose-700 px-2.5 py-1.5 text-xs font-medium text-white">Batalkan pesanan</span>
						</div>
					</Box>
				),
				note: "Akibatnya disebutkan, dan tombolnya mengulang aksinya.",
			}}
		/>
	);
}

export function ComponentsExample() {
	const labels = ["Beli", "Checkout", "Simpan", "Kirim"];
	const drifted = [
		"rounded-sm bg-blue-600 px-3 py-1 text-xs text-white",
		"rounded-full bg-blue-700 px-4 py-2 text-sm font-bold text-white",
		"rounded-lg bg-sky-700 px-2 py-1.5 text-[11px] text-white uppercase",
		"border-2 border-blue-600 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400",
	];
	return (
		<BeforeAfter
			title="Tombol dari empat halaman"
			bad={{
				content: (
					<Box>
						<div className="grid grid-cols-2 place-items-center gap-4">
							{labels.map((label, i) => (
								<span key={label} className={drifted[i]}>
									{label}
								</span>
							))}
						</div>
					</Box>
				),
				note: "Setiap kali diminta, AI menulis tombol dari nol. Birunya pun berbeda-beda.",
			}}
			good={{
				content: (
					<Box>
						<div className="grid grid-cols-2 place-items-center gap-4">
							{labels.map((label) => (
								<span key={label} className="min-w-20 rounded-md bg-blue-700 px-3 py-1.5 text-center text-xs font-medium text-white">
									{label}
								</span>
							))}
						</div>
					</Box>
				),
				note: "Semua halaman memakai Button yang sama.",
			}}
			points={[
				"Tulis di docs/ui.md: satu library, satu folder komponen. AI membacanya sebelum membuat halaman.",
				"Tanpa aturan itu, mengubah warna tombol berarti mengedit dua puluh halaman.",
			]}
		/>
	);
}

const brandColors = [
	{ name: "Biru", value: "#1d4ed8" },
	{ name: "Hijau", value: "#047857" },
	{ name: "Ungu", value: "#7e22ce" },
];

/** Bisa dicoba: ganti warna merek. Di kiri sebagian warna ditulis langsung, jadi tertinggal. */
export function TokensExample() {
	const [color, setColor] = useState(brandColors[1].value);
	const old = brandColors[0].value;
	const sample = (main: string, missed: string) => (
		<div className="rounded-lg border border-line bg-white p-4 text-stone-900">
			<p className="flex items-center justify-between text-xs font-semibold">
				Kopi Gayo 250 g
				<span className="rounded-full px-2 py-0.5 text-[10px] text-white" style={{ background: missed }}>
					Baru
				</span>
			</p>
			<p className="mt-2 text-lg font-semibold" style={{ color: missed }}>
				Rp 65.000
			</p>
			<p className="mt-3 rounded-md py-1.5 text-center text-xs font-medium text-white" style={{ background: main }}>
				Tambah ke keranjang
			</p>
			<p className="mt-3 text-center text-xs underline underline-offset-2" style={{ color: missed }}>
				Lihat toko
			</p>
		</div>
	);
	return (
		<BeforeAfter
			title="Mengganti warna merek dari biru"
			bad={{ content: sample(color, old), note: "Warna ditulis langsung di setiap komponen. Tombolnya berganti, tiga lainnya terlewat." }}
			good={{ content: sample(color, color), note: "Semua memakai --primary. Satu baris diubah, semuanya ikut." }}
			points={["Setelah mengganti warna, cek kontrasnya: teks minimal 4,5:1, garis kolom isian minimal 3:1."]}
		>
			<div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Pilih warna merek">
				{brandColors.map(({ name, value }) => (
					<button
						key={name}
						type="button"
						aria-pressed={color === value}
						onClick={() => setColor(value)}
						className={`flex items-center gap-2 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
							color === value ? "border-accent bg-accent-soft text-accent" : "border-line hover:border-accent hover:text-accent"
						}`}
					>
						<span aria-hidden className="size-3 rounded-full" style={{ background: value }} />
						{name}
					</button>
				))}
			</div>
		</BeforeAfter>
	);
}

/** Bisa dicoba dengan keyboard. Tombol kiri sengaja dibuat dari span, jadi dilewati Tab dan pembaca layar. */
export function KeyboardExample() {
	const [saved, setSaved] = useState<"span" | "button" | null>(null);
	const look = "inline-block cursor-pointer self-center rounded-md bg-fg px-4 py-2 text-sm font-medium text-bg";
	const status = (kind: "span" | "button") => <p className="mt-3 h-4 text-center text-xs text-muted">{saved === kind ? "Tersimpan" : ""}</p>;
	return (
		<BeforeAfter
			title="Coba tekan Tab, lalu Enter"
			bad={{
				content: (
					<Box>
						<span className={look} onClick={() => setSaved("span")}>
							Simpan
						</span>
						{status("span")}
					</Box>
				),
				note: "<span onClick>: hanya bisa diklik. Tab melewatinya, dan pembaca layar tidak menyebutnya tombol.",
			}}
			good={{
				content: (
					<Box>
						<button
							type="button"
							className={`${look} focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent`}
							onClick={() => setSaved("button")}
						>
							Simpan
						</button>
						{status("button")}
					</Box>
				),
				note: '<button>: fokusnya terlihat, dan jalan dengan Enter atau Spasi. Dibacakan "Simpan, tombol".',
			}}
			points={[
				"Fokus pindah berurutan sesuai susunan halaman. Esc menutup dialog.",
				"Label, judul, dan tombol memakai elemen aslinya, supaya dibacakan dengan benar.",
			]}
		/>
	);
}

export function EmailExample() {
	return (
		<BeforeAfter
			title="Email pesanan dikirim, dibuka di aplikasi email lama"
			bad={{
				content: (
					<div className="h-full min-h-56 rounded-lg border border-line bg-white p-3 font-serif text-sm text-black">
						<p className="inline-block border border-stone-400 px-1 text-xs">☒ Gambar tidak dimuat</p>
						<p className="mt-2">Pesanan Resi Total</p>
						<p>1042 JX0042 Rp 110.000</p>
						<p className="mt-2 text-blue-800 underline">Lacak pesanan</p>
						<p>Toko Bantuan Instagram</p>
					</div>
				),
				note: "Memakai flex, grid, dan isi berupa gambar. Banyak aplikasi email mengabaikannya, jadi susunannya hilang.",
			}}
			good={{
				content: (
					<div className="h-full min-h-56 rounded-lg border border-line bg-stone-100 p-3 text-stone-900">
						<div className="mx-auto max-w-56 rounded bg-white p-4 text-xs">
							<p className="font-semibold">Kopi Gayo</p>
							<p className="mt-3 text-sm font-semibold">Pesananmu sedang dikirim</p>
							<p className="mt-1.5 text-stone-600">Pesanan 1042, resi JX0042</p>
							<p className="mt-3 rounded bg-stone-900 py-2 text-center font-medium text-white">Lacak pesanan</p>
							<p className="mt-3 text-[11px] text-stone-600">Tombol tidak jalan? Buka toko.contoh.com/orders/1042</p>
						</div>
					</div>
				),
				note: "Susunannya tabel dengan inline style, lebar sekitar 600px, dan ada versi teks biasa.",
			}}
			points={["Satu layout untuk semua email: logo, isi, satu tombol, footer.", "Nama, link, dan total diisi dari data, dan data pengguna di-escape."]}
		/>
	);
}

export function MobileFormExample() {
	const keyboard = (
		<div aria-hidden className="grid shrink-0 grid-cols-10 gap-1 border-t border-line bg-line/60 p-2">
			{Array.from({ length: 40 }, (_, i) => (
				<span key={i} className="h-5 rounded-sm bg-surface" />
			))}
		</div>
	);
	const field = (
		<>
			<p className="text-[11px] font-semibold">Nomor resi</p>
			<p className="mt-1 rounded border border-accent px-2 py-1.5 text-xs">JX0042|</p>
		</>
	);
	return (
		<BeforeAfter
			title="Penjual mengisi resi di ponsel"
			bad={{
				content: (
					<Phone title="Kirim pesanan" footer={keyboard}>
						<p className="text-[11px] text-muted">Pesanan 1042, Kopi Gayo 250 g</p>
						<p className="mt-2 h-20 rounded bg-line" />
						<div className="mt-3">{field}</div>
						<p className={`mt-6 ${primary}`}>Kirim</p>
					</Phone>
				),
				note: "Keyboard menutupi tombol Kirim. Gerakan kembali membuang isian tanpa bertanya.",
			}}
			good={{
				content: (
					<Phone title="Pesanan 1042" footer={keyboard}>
						<div className="flex h-full flex-col justify-end">
							<div className="-mx-3 -mb-3 rounded-t-xl border-t border-line bg-surface p-3">
								<p aria-hidden className="mx-auto mb-3 h-1 w-8 rounded-full bg-line" />
								{field}
								<p className={`mt-3 ${primary}`}>Kirim</p>
							</div>
						</div>
					</Phone>
				),
				note: "Isian muncul sebagai sheet, dan tombol Kirim ikut naik di atas keyboard.",
			}}
			points={[
				"Gerakan kembali menutup sheet dulu, bukan keluar dari aplikasi. Kalau ada isian, tanya dulu.",
				"Dari detail kembali ke daftar, posisi gulirnya tetap sama.",
			]}
		/>
	);
}
