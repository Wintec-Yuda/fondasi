// Daftar semua topik dan subtopik Fondasi.
// Subtopik dengan `siap: true` punya file isi di src/content/<topik>/<subtopik>.mdx.
// Yang lain tampil di navigasi dengan label "segera".

export type Level = "wajib" | "penting" | "lanjutan";

export type Subtopic = {
	slug: string;
	judul: string;
	ringkas: string;
	level: Level;
	siap?: boolean;
};

export type Topic = {
	slug: string;
	judul: string;
	ringkas: string;
	subtopik: Subtopic[];
};

export const levelInfo: Record<Level, { label: string; arti: string }> = {
	wajib: { label: "Wajib", arti: "Harus dipahami sebelum aplikasi dipakai orang lain." },
	penting: { label: "Penting", arti: "Dibutuhkan begitu aplikasi mulai serius dipakai." },
	lanjutan: { label: "Lanjutan", arti: "Untuk kebutuhan tertentu atau skala yang lebih besar." },
};

export const topics: Topic[] = [
	{
		slug: "auth",
		judul: "Autentikasi (Auth)",
		ringkas: "Memastikan pengguna adalah orang yang ia akui: daftar, masuk, keluar, dan memulihkan akun.",
		subtopik: [
			{ slug: "register", judul: "Register", ringkas: "Membuat akun baru dengan aman, dari validasi sampai menyimpan password.", level: "wajib" },
			{ slug: "verifikasi-email", judul: "Verifikasi email", ringkas: "Membuktikan email benar milik pengguna sebelum akun dipakai penuh.", level: "penting" },
			{ slug: "login", judul: "Login", ringkas: "Memeriksa email dan password, lalu membuat sesi tanpa membuka celah.", level: "wajib", siap: true },
			{ slug: "session-vs-jwt", judul: "Session vs JWT", ringkas: "Dua cara mengingat pengguna yang sudah login, dan kapan memakai yang mana.", level: "wajib" },
			{ slug: "logout", judul: "Logout", ringkas: "Mengakhiri sesi di server, termasuk keluar dari semua perangkat.", level: "wajib" },
			{ slug: "reset-password", judul: "Lupa & reset password", ringkas: "Memulihkan akun lewat token sekali pakai yang punya batas waktu.", level: "wajib" },
			{ slug: "oauth", judul: "Login sosial (OAuth)", ringkas: "Masuk dengan Google atau GitHub tanpa menyimpan password sendiri.", level: "penting" },
			{ slug: "2fa-passkey", judul: "2FA & passkey", ringkas: "Lapisan kedua di atas password, sampai login tanpa password.", level: "lanjutan" },
		],
	},
	{
		slug: "otorisasi",
		judul: "Otorisasi",
		ringkas: "Setelah tahu siapa penggunanya, menentukan apa yang boleh ia lakukan.",
		subtopik: [
			{ slug: "rbac", judul: "Role & permission", ringkas: "Mengelompokkan hak akses lewat peran seperti admin, manager, dan staf.", level: "wajib" },
			{ slug: "cek-akses-server", judul: "Cek akses di server", ringkas: "Kenapa menyembunyikan tombol di UI tidak pernah cukup.", level: "wajib" },
			{ slug: "kepemilikan-data", judul: "Kepemilikan data", ringkas: "Memastikan pengguna hanya bisa melihat dan mengubah datanya sendiri.", level: "wajib" },
			{ slug: "multi-tenant", judul: "Multi-tenant", ringkas: "Memisahkan data antar perusahaan atau tim dalam satu aplikasi.", level: "lanjutan" },
		],
	},
	{
		slug: "keamanan",
		judul: "Keamanan",
		ringkas: "Celah yang paling sering muncul di aplikasi web, dan cara menutupnya.",
		subtopik: [
			{ slug: "hashing-password", judul: "Hashing password", ringkas: "Kenapa password di-hash, bukan dienkripsi, dan algoritma yang dipakai.", level: "wajib" },
			{ slug: "xss", judul: "XSS", ringkas: "Script penyerang yang ikut berjalan di halaman pengguna lain.", level: "wajib" },
			{ slug: "csrf", judul: "CSRF", ringkas: "Situs lain yang menumpang sesi pengguna untuk mengirim request.", level: "wajib" },
			{ slug: "sql-injection", judul: "SQL injection", ringkas: "Input pengguna yang berubah menjadi perintah database.", level: "wajib" },
			{ slug: "rate-limiting", judul: "Rate limiting", ringkas: "Membatasi jumlah request untuk menahan brute force dan penyalahgunaan.", level: "wajib" },
			{ slug: "cors", judul: "CORS", ringkas: "Aturan browser tentang situs mana yang boleh memanggil API-mu.", level: "penting" },
			{ slug: "header-keamanan", judul: "Header keamanan", ringkas: "CSP, HSTS, dan header lain yang memperkecil dampak serangan.", level: "penting" },
			{ slug: "secret-env", judul: "Secret & env", ringkas: "Menyimpan API key dan password database tanpa ikut bocor ke repo.", level: "wajib" },
			{ slug: "validasi-input", judul: "Validasi input", ringkas: "Tidak pernah memercayai data dari luar, sekecil apa pun.", level: "wajib" },
		],
	},
	{
		slug: "database",
		judul: "Database",
		ringkas: "Menyimpan data supaya benar, konsisten, cepat dicari, dan tidak hilang.",
		subtopik: [
			{ slug: "desain-tabel", judul: "Desain tabel & relasi", ringkas: "Memecah data ke tabel dan menghubungkannya dengan benar.", level: "wajib" },
			{ slug: "index", judul: "Index", ringkas: "Membuat query cepat, dan kapan index justru memperlambat.", level: "penting" },
			{ slug: "transaksi", judul: "Transaksi", ringkas: "Beberapa perubahan yang harus berhasil semua atau gagal semua.", level: "wajib" },
			{ slug: "race-condition", judul: "Race condition", ringkas: "Dua request bersamaan yang membuat data jadi salah, seperti stok minus.", level: "penting" },
			{ slug: "migrasi", judul: "Migrasi", ringkas: "Mengubah struktur database dengan aman dan bisa dilacak.", level: "wajib" },
			{ slug: "soft-delete", judul: "Soft delete", ringkas: "Menandai data sebagai terhapus tanpa benar-benar menghapusnya.", level: "penting" },
			{ slug: "pagination", judul: "Pagination", ringkas: "Menampilkan data banyak sedikit demi sedikit: offset atau cursor.", level: "wajib" },
			{ slug: "backup", judul: "Backup", ringkas: "Memastikan data bisa dikembalikan saat terjadi kesalahan.", level: "penting" },
		],
	},
	{
		slug: "api",
		judul: "API",
		ringkas: "Cara frontend, aplikasi mobile, dan layanan lain berbicara dengan servermu.",
		subtopik: [
			{ slug: "rest-dasar", judul: "REST dasar", ringkas: "Resource, method HTTP, dan bentuk URL yang mudah dipahami.", level: "wajib" },
			{ slug: "status-code", judul: "Status code", ringkas: "Memilih 200, 400, 401, 403, 404, atau 500 dengan tepat.", level: "wajib" },
			{ slug: "format-error", judul: "Format error", ringkas: "Pesan error yang konsisten, berguna, dan tidak membocorkan detail.", level: "penting" },
			{ slug: "validasi-request", judul: "Validasi request", ringkas: "Memeriksa bentuk dan isi data sebelum diproses.", level: "wajib" },
			{ slug: "versioning", judul: "Versioning", ringkas: "Mengubah API tanpa merusak aplikasi yang sudah memakainya.", level: "lanjutan" },
			{ slug: "idempotency", judul: "Idempotency", ringkas: "Request yang terkirim dua kali tidak boleh membuat data ganda.", level: "penting" },
			{ slug: "webhook", judul: "Webhook", ringkas: "Menerima kabar dari layanan lain, dan memastikan kabarnya asli.", level: "penting" },
		],
	},
	{
		slug: "background-job",
		judul: "Background Job",
		ringkas: "Pekerjaan yang dikerjakan di belakang layar supaya pengguna tidak menunggu.",
		subtopik: [
			{ slug: "kapan-butuh-worker", judul: "Kapan butuh worker", ringkas: "Tanda-tanda sebuah proses harus dipindah keluar dari request.", level: "wajib" },
			{ slug: "queue", judul: "Queue", ringkas: "Antrean pekerjaan, cara kerjanya, dan pilihan teknologinya.", level: "penting" },
			{ slug: "retry", judul: "Retry & dead letter", ringkas: "Mengulang pekerjaan yang gagal tanpa membuatnya berulang selamanya.", level: "penting" },
			{ slug: "cron", judul: "Cron & scheduler", ringkas: "Pekerjaan yang berjalan rutin pada jam tertentu.", level: "penting" },
			{ slug: "job-idempoten", judul: "Job idempoten", ringkas: "Job yang aman dijalankan lebih dari sekali.", level: "lanjutan" },
		],
	},
	{
		slug: "email-notifikasi",
		judul: "Email & Notifikasi",
		ringkas: "Mengirim pesan ke pengguna supaya sampai, cepat, dan tidak masuk spam.",
		subtopik: [
			{ slug: "layanan-email", judul: "Layanan pengirim", ringkas: "SMTP atau API, dan memilih layanan pengirim email.", level: "wajib" },
			{ slug: "template-email", judul: "Template email", ringkas: "Email yang rapi di berbagai aplikasi email dan mudah dirawat.", level: "penting" },
			{ slug: "email-lewat-queue", judul: "Email lewat queue", ringkas: "Kenapa mengirim email tidak boleh membuat request lambat.", level: "penting" },
			{ slug: "deliverability", judul: "Deliverability", ringkas: "SPF, DKIM, dan DMARC supaya email tidak masuk spam.", level: "penting" },
			{ slug: "notifikasi", judul: "Notifikasi in-app & push", ringkas: "Memberi kabar di dalam aplikasi dan ke perangkat pengguna.", level: "lanjutan" },
		],
	},
	{
		slug: "file-storage",
		judul: "File & Storage",
		ringkas: "Menerima, menyimpan, dan menyajikan file dengan aman.",
		subtopik: [
			{ slug: "upload-aman", judul: "Upload aman", ringkas: "Membatasi jenis, ukuran, dan nama file yang diunggah.", level: "wajib" },
			{ slug: "object-storage", judul: "Object storage", ringkas: "Menyimpan file di S3 atau MinIO, bukan di server aplikasi.", level: "penting" },
			{ slug: "gambar", judul: "Gambar & resize", ringkas: "Mengecilkan dan menyajikan gambar dengan ukuran yang pas.", level: "penting" },
			{ slug: "signed-url", judul: "Signed URL", ringkas: "Akses file privat yang hanya berlaku sementara.", level: "lanjutan" },
		],
	},
	{
		slug: "performa",
		judul: "Performa & Cache",
		ringkas: "Membuat aplikasi tetap cepat saat data dan pengguna bertambah.",
		subtopik: [
			{ slug: "kapan-butuh-cache", judul: "Kapan butuh cache", ringkas: "Mengukur dulu, baru menyimpan hasil yang mahal dihitung.", level: "penting" },
			{ slug: "redis", judul: "Redis", ringkas: "Penyimpanan cepat untuk cache, sesi, dan rate limit.", level: "penting" },
			{ slug: "cache-invalidation", judul: "Cache invalidation", ringkas: "Memastikan cache tidak menampilkan data lama.", level: "lanjutan" },
			{ slug: "n-plus-1", judul: "N+1 query", ringkas: "Satu halaman yang diam-diam menjalankan ratusan query.", level: "wajib" },
			{ slug: "cdn", judul: "CDN", ringkas: "Menyajikan file statis dari server yang dekat dengan pengguna.", level: "penting" },
		],
	},
	{
		slug: "frontend",
		judul: "Frontend Dasar",
		ringkas: "Hal mendasar di sisi tampilan yang sering terlewat saat ngoding cepat.",
		subtopik: [
			{ slug: "rendering", judul: "Rendering", ringkas: "SSR, CSR, dan SSG: di mana halaman dibuat, dan dampaknya.", level: "wajib" },
			{ slug: "state", judul: "State", ringkas: "Menyimpan data tampilan di tempat yang tepat.", level: "penting" },
			{ slug: "form-validasi", judul: "Form & validasi", ringkas: "Form yang jelas, divalidasi di browser dan tetap dicek di server.", level: "wajib" },
			{ slug: "loading-error", judul: "Loading & error state", ringkas: "Apa yang dilihat pengguna saat menunggu atau saat gagal.", level: "wajib" },
			{ slug: "aksesibilitas", judul: "Aksesibilitas", ringkas: "Aplikasi yang bisa dipakai dengan keyboard dan pembaca layar.", level: "penting" },
		],
	},
	{
		slug: "deployment",
		judul: "Deployment & Operasional",
		ringkas: "Membawa aplikasi ke production, lalu menjaganya tetap hidup.",
		subtopik: [
			{ slug: "environment", judul: "Environment", ringkas: "Memisahkan development, staging, dan production.", level: "wajib" },
			{ slug: "ci-cd", judul: "CI/CD", ringkas: "Tes dan deploy otomatis setiap ada perubahan.", level: "penting" },
			{ slug: "docker", judul: "Docker", ringkas: "Membungkus aplikasi supaya berjalan sama di mana pun.", level: "penting" },
			{ slug: "logging", judul: "Logging", ringkas: "Mencatat kejadian penting tanpa mencatat data rahasia.", level: "wajib" },
			{ slug: "monitoring", judul: "Monitoring & alert", ringkas: "Tahu aplikasi bermasalah sebelum pengguna mengeluh.", level: "penting" },
			{ slug: "domain-https", judul: "Domain & HTTPS", ringkas: "Menghubungkan domain dan memastikan semua lalu lintas terenkripsi.", level: "wajib" },
		],
	},
	{
		slug: "testing",
		judul: "Testing",
		ringkas: "Membuktikan kode bekerja, terutama kode yang ditulis AI.",
		subtopik: [
			{ slug: "unit", judul: "Unit test", ringkas: "Menguji satu fungsi atau logika secara terpisah.", level: "penting" },
			{ slug: "integration", judul: "Integration test", ringkas: "Menguji beberapa bagian bersama, termasuk database.", level: "penting" },
			{ slug: "e2e", judul: "End-to-end test", ringkas: "Menguji alur lengkap seperti pengguna sungguhan di browser.", level: "lanjutan" },
			{ slug: "apa-yang-dites", judul: "Apa yang wajib dites", ringkas: "Memilih bagian yang paling berisiko untuk diuji lebih dulu.", level: "wajib" },
		],
	},
];

export function findTopic(slug: string) {
	return topics.find((t) => t.slug === slug);
}

export function findSubtopic(topicSlug: string, subSlug: string) {
	const topic = findTopic(topicSlug);
	const sub = topic?.subtopik.find((s) => s.slug === subSlug);
	return topic && sub ? { topic, sub } : undefined;
}

export const totalSubtopik = topics.reduce((n, t) => n + t.subtopik.length, 0);
export const totalSiap = topics.reduce((n, t) => n + t.subtopik.filter((s) => s.siap).length, 0);
