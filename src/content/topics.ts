// Daftar semua topik dan subtopik Fondasi.
// Subtopik dengan `ready: true` punya file isi di src/content/<topic>/<subtopic>.mdx yang terdaftar di registry.ts.
// Yang lain tampil di navigasi dengan label "segera".

export type Level = "required" | "important" | "advanced";

// Bagian aplikasi yang disentuh kartu. Yang menyentuh dua sisi ditulis ["frontend", "backend"], sedangkan "general" selalu sendirian.
export type Area = "frontend" | "backend" | "general";

export type Subtopic = {
	slug: string;
	title: string;
	summary: string;
	areas: Area[];
	level: Level;
	ready?: boolean;
};

export type Topic = {
	slug: string;
	title: string;
	summary: string;
	subtopics: Subtopic[];
};

export const levelInfo: Record<Level, { label: string; description: string }> = {
	required: { label: "Wajib", description: "Harus dipahami sebelum aplikasi dipakai orang lain." },
	important: { label: "Penting", description: "Dibutuhkan begitu aplikasi mulai serius dipakai." },
	advanced: { label: "Lanjutan", description: "Untuk kebutuhan tertentu atau skala yang lebih besar." },
};

export const areaInfo: Record<Area, { label: string; description: string }> = {
	frontend: { label: "Frontend", description: "Yang dikerjakan di browser atau aplikasi HP: tampilan, form, dan state." },
	backend: { label: "Backend", description: "Yang dikerjakan di server: aturan, database, dan job." },
	general: { label: "Umum", description: "Dipakai di seluruh proyek, apa pun bagiannya." },
};

export const topics: Topic[] = [
	{
		slug: "core",
		title: "Core",
		summary: "Merancang app sebelum coding: kebutuhan, layar, aturan, data, arsitektur, API, dan rilis. Setiap langkah menghasilkan dokumen yang siap diberikan ke AI.",
		subtopics: [
			{ slug: "requirements", title: "Kebutuhan & ruang lingkup", summary: "Masalahnya apa, siapa penggunanya, uangnya mengalir ke mana, dan apa yang masuk MVP. Hasilnya user story bernomor dan tabel role dan aksi.", areas: ["general"], level: "required", ready: true },
			{ slug: "screen-flow", title: "Alur layar", summary: "Peta halaman, isi dan aksinya, dan state setiap layar. Dibuat sebelum database, karena dari sinilah data yang dibutuhkan kelihatan.", areas: ["general"], level: "required", ready: true },
			{ slug: "status-rules", title: "Status & aturan", summary: "Status apa saja yang ada, siapa yang boleh mengubahnya, dan siapa yang menang kalau dua hal terjadi bersamaan.", areas: ["general"], level: "required", ready: true },
			{ slug: "erd", title: "ERD", summary: "Dari kebutuhan, layar, dan status ke entitas, tanya relasi dari dua arah, lalu kelompokkan per domain. Monolith memakai FK, microservice merujuk lewat id.", areas: ["general"], level: "required", ready: true },
			{ slug: "architecture", title: "Arsitektur", summary: "Monolith atau microservice, modul per domain, dan layer controller, service, repository. Hasilnya diagram modul dan struktur folder.", areas: ["general"], level: "required", ready: true },
			{ slug: "api-contract", title: "Kontrak API", summary: "Daftar endpoint dengan input, output, dan format error yang disepakati sebelum backend dan frontend dikerjakan.", areas: ["general"], level: "required", ready: true },
			{ slug: "cross-check", title: "Periksa silang", summary: "Telusuri setiap story sampai ke layar, endpoint, dan tabelnya. Bolongnya ditambal di dokumen, sebelum jadi kode.", areas: ["general"], level: "required", ready: true },
			{ slug: "release-plan", title: "Rencana rilis", summary: "Urutan pengerjaan dengan yang paling berisiko lebih dulu, milestone yang bisa didemokan, dan cara memantau aplikasi setelah live.", areas: ["general"], level: "important", ready: true },
		],
	},
	{
		slug: "ai-workflow",
		title: "Kerja bareng AI",
		summary: "Cara meminta, membatasi, dan memeriksa AI, supaya cepat tanpa kehilangan kendali atas kodemu.",
		subtopics: [
			{ slug: "project-rules", title: "File aturan proyek", summary: "AGENTS.md berisi perintah, keputusan, dan jebakan yang tidak kelihatan dari kode. Pendek dan bisa dicek.", areas: ["general"], level: "required", ready: true },
			{ slug: "ai-access", title: "Batas akses AI", summary: "Tentukan yang boleh, yang harus bertanya, dan yang tidak bisa disentuh sama sekali, seperti secret dan production.", areas: ["general"], level: "required", ready: true },
			{ slug: "task-breakdown", title: "Memecah tugas", summary: "Satu tugas kecil dengan acuan, \"selesai kalau\", dan batasnya. Hasilnya bisa dibaca dan dicoba sekali duduk.", areas: ["general"], level: "required", ready: true },
			{ slug: "review-output", title: "Memeriksa hasil AI", summary: "Lihat daftar file, baca bagian uang dan izin, coba jalur gagal, dan minta bukti, bukan janji.", areas: ["general"], level: "required", ready: true },
			{ slug: "safe-git", title: "Git yang aman", summary: "Commit sebelum AI mengubah sesuatu, dan tahu cara membatalkan di setiap keadaan.", areas: ["general"], level: "required", ready: true },
			{ slug: "debugging", title: "Mencari bug", summary: "Munculkan dulu, buktikan penyebabnya, tulis tes yang gagal, baru perbaiki.", areas: ["general"], level: "important", ready: true },
			{ slug: "refactoring", title: "Merapikan kode", summary: "Tes dulu, rapikan satu hal, dan hasilnya tetap sama. Commit-nya terpisah dari fitur dan perbaikan bug.", areas: ["general"], level: "important", ready: true },
		],
	},
	{
		slug: "auth",
		title: "Autentikasi (Auth)",
		summary: "Memastikan pengguna adalah orang yang ia akui: memilih cara login, daftar, masuk, keluar, dan memulihkan akun.",
		subtopics: [
			{ slug: "choose-method", title: "Pilih cara login", summary: "Password, Google, kode lewat email, atau passkey. Pilih satu cara utama dan cadangannya, baru library atau layanannya.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "auth-design", title: "Rancangan auth", summary: "Tabel, status akun, semua batas waktu dalam angka, dan apa yang berlaku kalau dua cara masuk bertabrakan.", areas: ["backend"], level: "required", ready: true },
			{ slug: "register", title: "Register", summary: "Validasi input, tolak password lemah, simpan hash-nya, lalu minta verifikasi email tanpa membocorkan email yang sudah terdaftar.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "email-verification", title: "Verifikasi email", summary: "Link berisi token sekali pakai dikirim ke email untuk membuktikan alamatnya milik pengguna. Sebelum itu, akunnya belum bisa dipakai masuk.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "login", title: "Login", summary: "Server mencocokkan email dan password, lalu memberi sesi lewat cookie supaya pengguna tetap dikenali.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "session-vs-jwt", title: "Session vs JWT", summary: "Session: server yang mengingat pengguna. JWT: pengguna membawa bukti yang ditandatangani server.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "logout", title: "Logout", summary: "Menghapus sesi di server, bukan cuma cookie di browser. Termasuk keluar dari semua perangkat.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "password-reset", title: "Lupa & reset password", summary: "Link berisi token acak sekali pakai dikirim ke email, lalu password baru disimpan dan semua sesi dicabut.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "oauth", title: "Login sosial (OAuth)", summary: "Google atau GitHub yang memeriksa password, lalu servermu menerima identitas pengguna dan membuat sesi sendiri.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "2fa-passkey", title: "2FA & passkey", summary: "Kode dari aplikasi authenticator sebagai lapisan kedua, atau passkey yang menggantikan password dan tahan phishing.", areas: ["frontend", "backend"], level: "advanced", ready: true },
			{ slug: "account-management", title: "Kelola akun", summary: "Ganti password dan email, daftar perangkat, tautkan Google, dan hapus akun. Semuanya lewat verifikasi ulang.", areas: ["frontend", "backend"], level: "important", ready: true },
		],
	},
	{
		slug: "authorization",
		title: "Otorisasi",
		summary: "Setelah tahu siapa penggunanya, menentukan apa yang boleh ia lakukan.",
		subtopics: [
			{ slug: "choose-model", title: "Pilih model izin", summary: "Pemilik data, role, role per toko, atau multi-tenant. Pilih yang paling sederhana dan cukup.", areas: ["backend"], level: "required", ready: true },
			{ slug: "permission-matrix", title: "Matriks izin", summary: "Siapa boleh melakukan apa, pada data yang mana, saat status apa, dan apa balasannya kalau ditolak.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "rbac", title: "Role & permission", summary: "Role adalah kumpulan izin. Kode memeriksa izin seperti product.update beserta produknya, bukan nama role.", areas: ["backend"], level: "required", ready: true },
			{ slug: "server-side-checks", title: "Cek akses di server", summary: "Setiap request dicek izinnya di server, karena tombol yang disembunyikan tetap bisa dipanggil langsung.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "data-ownership", title: "Kepemilikan data", summary: "Setiap query difilter pihak yang berhak, supaya mengganti ID di URL tidak membuka data orang lain (IDOR).", areas: ["backend"], level: "required", ready: true },
			{ slug: "member-management", title: "Kelola anggota & admin", summary: "Mengundang, mengganti role, dan mengeluarkan orang, tanpa toko kehilangan pemilik terakhirnya. Aksi admin dicatat.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "access-tests", title: "Tes izin", summary: "Satu tabel berisi setiap endpoint dan setiap jenis pengguna, karena izin yang bocor tidak memunculkan error.", areas: ["backend"], level: "required", ready: true },
			{ slug: "multi-tenant", title: "Multi-tenant", summary: "Data banyak perusahaan dalam satu aplikasi, dipisah dengan tenant_id yang difilter otomatis di setiap query.", areas: ["backend"], level: "advanced", ready: true },
		],
	},
	{
		slug: "security",
		title: "Keamanan",
		summary: "Celah yang paling sering muncul di aplikasi web, dan cara menutupnya.",
		subtopics: [
			{ slug: "threat-map", title: "Peta ancaman", summary: "Apa yang dijaga, siapa yang bisa merusaknya, penahannya, dan cara membuktikan penahan itu bekerja.", areas: ["general"], level: "required", ready: true },
			{ slug: "password-hashing", title: "Hashing password", summary: "Password disimpan sebagai hash yang sengaja lambat (argon2id atau bcrypt), bukan teks asli atau enkripsi.", areas: ["backend"], level: "required", ready: true },
			{ slug: "input-validation", title: "Validasi input", summary: "Setiap input dicek dengan skema di server: tipe, panjang, rentang, dan field yang diizinkan.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "xss", title: "XSS", summary: "Data dari pengguna ditampilkan sebagai teks, bukan dijalankan sebagai script di browser orang lain.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "csrf", title: "CSRF", summary: "Situs lain tidak boleh bisa mengirim request atas nama pengguna yang sedang login.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "sql-injection", title: "SQL injection", summary: "Input pengguna dikirim sebagai parameter, tidak pernah digabung ke perintah SQL.", areas: ["backend"], level: "required", ready: true },
			{ slug: "rate-limiting", title: "Rate limiting", summary: "Batasi jumlah request per IP dan per akun, lalu balas 429 jika berlebihan.", areas: ["backend"], level: "required", ready: true },
			{ slug: "secrets", title: "Secret & env", summary: "API key dan password disimpan di environment variable atau secret manager, tidak pernah di repo.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "personal-data", title: "Data pribadi", summary: "Kumpulkan seperlunya, catat untuk apa, dan sediakan cara melihat, memperbaiki, serta menghapusnya.", areas: ["general"], level: "required", ready: true },
			{ slug: "dependencies", title: "Paket pihak ketiga", summary: "Cek paket sebelum dipasang, terutama saran AI. Kunci versinya dengan lockfile, dan tambal celahnya.", areas: ["general"], level: "required", ready: true },
			{ slug: "security-headers", title: "Header keamanan", summary: "HSTS, CSP, dan header lain yang memperkecil dampak serangan di browser.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "cors", title: "CORS", summary: "Aturan browser tentang origin mana yang boleh membaca respons API-mu. Bukan pengganti autentikasi.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "ssrf", title: "SSRF & open redirect", summary: "Server jangan sembarang membuka URL dari pengguna, dan jangan mengarahkan pengguna ke situs luar.", areas: ["backend"], level: "important", ready: true },
		],
	},
	{
		slug: "database",
		title: "Database",
		summary: "Menyimpan data supaya benar, konsisten, cepat dicari, dan tidak hilang.",
		subtopics: [
			{ slug: "data-access", title: "Pilih cara akses database", summary: "Eloquent, Drizzle, Prisma, atau sqlc. Satu alat untuk seluruh aplikasi, dan SQL langsung untuk bagian yang sulit.", areas: ["backend"], level: "important", ready: true },
			{ slug: "constraints", title: "Constraint & tipe data", summary: "NOT NULL, UNIQUE, CHECK, dan foreign key menjaga data tetap benar walau kode lupa mengecek. Uang bigint atau numeric, waktu timestamptz.", areas: ["backend"], level: "required", ready: true },
			{ slug: "indexes", title: "Index", summary: "Index membuat WHERE, JOIN, dan ORDER BY cepat. Pasang yang dipakai saja dan buktikan dengan EXPLAIN.", areas: ["backend"], level: "important", ready: true },
			{ slug: "transactions", title: "Transaksi", summary: "Beberapa perubahan yang saling terkait: berhasil semua (COMMIT) atau batal semua (ROLLBACK).", areas: ["backend"], level: "required", ready: true },
			{ slug: "race-conditions", title: "Race condition", summary: "Dua request bersamaan bisa membuat stok minus. Hitung di database dengan update atomik atau lock.", areas: ["backend"], level: "important", ready: true },
			{ slug: "migrations", title: "Migrasi", summary: "Perubahan skema lewat file migrasi di Git, dan perubahan besar dipecah supaya kode lama tidak rusak.", areas: ["backend"], level: "required", ready: true },
			{ slug: "pagination", title: "Pagination", summary: "Selalu batasi jumlah data. Offset untuk tabel kecil, cursor untuk data besar dan infinite scroll.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "search", title: "Pencarian", summary: "PostgreSQL sudah cukup untuk kebanyakan aplikasi: pg_trgm untuk nama, full-text search untuk teks panjang.", areas: ["backend"], level: "important", ready: true },
			{ slug: "reports", title: "Laporan & ringkasan", summary: "Angka per hari dan per bulan yang benar: hari memakai WIB, status dipilih sengaja, dan tidak ada yang terhitung dua kali.", areas: ["backend"], level: "important", ready: true },
			{ slug: "soft-delete", title: "Soft delete & masa simpan", summary: "Isi deleted_at alih-alih DELETE, dan tulis berapa lama setiap jenis data disimpan.", areas: ["backend"], level: "important", ready: true },
			{ slug: "connection-pool", title: "Koneksi & pool", summary: "Database hanya menerima koneksi terbatas. Satu pool per aplikasi, dan pooler di depannya untuk serverless.", areas: ["backend"], level: "important", ready: true },
			{ slug: "backups", title: "Backup", summary: "Backup otomatis di tempat terpisah, dan rutin dicoba restore. Backup yang belum pernah dicoba belum terbukti.", areas: ["backend"], level: "important", ready: true },
		],
	},
	{
		slug: "api",
		title: "API",
		summary: "Cara frontend, aplikasi mobile, dan layanan lain berbicara dengan servermu.",
		subtopics: [
			{ slug: "rest-basics", title: "REST dasar", summary: "URL berisi kata benda, method HTTP sebagai kata kerja, dan GET tidak pernah mengubah data.", areas: ["backend"], level: "required", ready: true },
			{ slug: "status-codes", title: "Status code", summary: "2xx berhasil, 4xx salah client (401 belum login, 403 tanpa izin, 422 validasi), 5xx salah server.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "error-format", title: "Format error", summary: "Satu bentuk error untuk semua endpoint (RFC 9457). Detail teknis hanya di log, bukan di respons.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "request-validation", title: "Validasi request", summary: "Params, query, dan body di-parse dengan skema, lalu hanya data hasil parse yang dipakai.", areas: ["backend"], level: "required", ready: true },
			{ slug: "idempotency", title: "Idempotency", summary: "Request yang diulang dengan Idempotency-Key yang sama tidak membuat pesanan atau pembayaran ganda.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "webhooks", title: "Webhook", summary: "Verifikasi tanda tangan dari body mentah, cegah event ganda, balas cepat, dan proses lewat queue.", areas: ["backend"], level: "important", ready: true },
			{ slug: "calling-apis", title: "Memanggil API luar", summary: "Setiap panggilan keluar punya batas waktu, aturan kapan boleh diulang, dan rencana saat layanannya mati.", areas: ["backend"], level: "required", ready: true },
			{ slug: "realtime", title: "Realtime", summary: "Mulai dari tanya berkala. SSE untuk kabar satu arah, WebSocket hanya untuk yang dua arah.", areas: ["frontend", "backend"], level: "advanced", ready: true },
			{ slug: "versioning", title: "Versioning", summary: "Utamakan perubahan yang kompatibel. Versi baru hanya untuk perubahan yang merusak klien lama.", areas: ["backend"], level: "advanced", ready: true },
		],
	},
	{
		slug: "background-jobs",
		title: "Background Job",
		summary: "Pekerjaan yang dikerjakan di belakang layar supaya pengguna tidak menunggu.",
		subtopics: [
			{ slug: "when-to-use-workers", title: "Kapan butuh worker", summary: "Proses yang lebih dari 1–2 detik atau bergantung pada layanan luar dipindah ke worker lewat queue.", areas: ["backend"], level: "required", ready: true },
			{ slug: "job-list", title: "Daftar job", summary: "Setiap kata \"otomatis\" di aturan bisnis menjadi satu job: pemicunya, akibatnya, dan kenapa aman diulang.", areas: ["backend"], level: "required", ready: true },
			{ slug: "queues", title: "Queue", summary: "Aplikasi menaruh job di antrean, worker mengambil dan mengerjakannya. Dispatch setelah commit.", areas: ["backend"], level: "important", ready: true },
			{ slug: "outbox", title: "Outbox", summary: "Data dan job disimpan dalam satu transaksi, supaya refund atau email tidak hilang saat server mati.", areas: ["backend"], level: "advanced", ready: true },
			{ slug: "retries", title: "Retry & dead letter", summary: "Ulangi job gagal dengan jeda makin lama dan batas percobaan, lalu pindahkan ke dead letter dengan alert.", areas: ["backend"], level: "important", ready: true },
			{ slug: "idempotent-jobs", title: "Job idempoten", summary: "Anggap setiap job bisa jalan dua kali, jadi cek apakah sudah dikerjakan dan pakai upsert.", areas: ["backend"], level: "required", ready: true },
			{ slug: "cron", title: "Cron & scheduler", summary: "Jadwal ditulis di kode, hanya satu instance yang jalan, dan ada alert jika gagal atau terlewat.", areas: ["backend"], level: "important", ready: true },
			{ slug: "export-import", title: "Ekspor & impor", summary: "Ekspor dibaca per halaman dan aman dibuka di Excel. Impor diperiksa dulu, baru disimpan setelah disetujui.", areas: ["backend"], level: "important", ready: true },
		],
	},
	{
		slug: "payments",
		title: "Pembayaran",
		summary: "Menerima, mengembalikan, dan mencocokkan uang tanpa ada yang hilang atau tercatat dua kali.",
		subtopics: [
			{ slug: "payment-methods", title: "Pilih cara bayar", summary: "QRIS dan e-wallet dulu, karena uangnya bisa dikembalikan otomatis. Cocokkan batas refund dengan batas pesanan.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "payment-flow", title: "Alur bayar", summary: "Lunas hanya dari webhook atau API gateway, lewat satu fungsi yang mengunci pesanan dan mencocokkan jumlah.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "refunds", title: "Refund", summary: "Pembatalan dan job refund disimpan sekaligus, diulang dengan kunci yang sama, selesai setelah gateway mengonfirmasi.", areas: ["backend"], level: "required", ready: true },
			{ slug: "seller-balance", title: "Saldo & pencairan", summary: "Saldo adalah jumlah catatan masuk dan keluar. Pencairan mengunci toko dulu supaya tidak bisa minus.", areas: ["backend"], level: "important", ready: true },
			{ slug: "reconciliation", title: "Mencocokkan uang", summary: "Bandingkan database dengan laporan gateway setiap hari, dua arah, per transaksi.", areas: ["backend"], level: "important", ready: true },
			{ slug: "subscriptions", title: "Langganan", summary: "Akses ditentukan dari tanggal habis, satu tagihan per periode, dan ada masa tenggang.", areas: ["backend"], level: "advanced", ready: true },
		],
	},
	{
		slug: "email-notifications",
		title: "Email & Notifikasi",
		summary: "Mengirim pesan ke pengguna supaya sampai, cepat, dan tidak masuk spam.",
		subtopics: [
			{ slug: "message-list", title: "Daftar pesan", summary: "Setiap kejadian yang perlu diberitahukan: ke siapa, kapan, isinya apa, dan boleh dimatikan atau tidak.", areas: ["backend"], level: "required", ready: true },
			{ slug: "email-providers", title: "Layanan pengirim", summary: "Kirim lewat layanan seperti Resend, Postmark, atau SES dari domain sendiri. Tangani bounce.", areas: ["backend"], level: "required", ready: true },
			{ slug: "email-templates", title: "Template email", summary: "Satu layout, lebar 600px, inline style, satu tombol aksi, dan versi teks biasa.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "queued-emails", title: "Email lewat queue", summary: "Email selalu dikirim lewat queue setelah commit, supaya request tetap cepat dan bisa diulang.", areas: ["backend"], level: "important", ready: true },
			{ slug: "deliverability", title: "Deliverability", summary: "SPF, DKIM, dan DMARC di DNS, one-click unsubscribe, dan spam rate rendah supaya tidak masuk spam.", areas: ["backend"], level: "important", ready: true },
			{ slug: "notifications", title: "Notifikasi in-app & push", summary: "Simpan di tabel notifications, kirim lewat queue ke channel yang dipilih pengguna.", areas: ["frontend", "backend"], level: "advanced", ready: true },
		],
	},
	{
		slug: "file-storage",
		title: "File & Storage",
		summary: "Menerima, menyimpan, dan menyajikan file dengan aman.",
		subtopics: [
			{ slug: "file-plan", title: "Rancangan file", summary: "Jenis file, siapa yang boleh membuka, di bucket mana, dan kapan dihapus.", areas: ["backend"], level: "required", ready: true },
			{ slug: "secure-uploads", title: "Upload aman", summary: "Batasi ekstensi, isi, dan ukuran file, ganti nama dengan nama acak, simpan di luar folder yang bisa menjalankan script.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "object-storage", title: "Object storage", summary: "File disimpan di bucket privat (R2, S3, Supabase), di-upload langsung dengan presigned URL.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "images", title: "Gambar & resize", summary: "Buat beberapa ukuran WebP atau AVIF, tampilkan dengan srcset, dan selalu isi width dan height.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "signed-urls", title: "Signed URL", summary: "Cek izin dulu, lalu beri link file privat yang kedaluwarsa dalam beberapa menit.", areas: ["backend"], level: "important", ready: true },
		],
	},
	{
		slug: "performance",
		title: "Performa & Cache",
		summary: "Membuat aplikasi tetap cepat saat data dan pengguna bertambah.",
		subtopics: [
			{ slug: "measure-first", title: "Ukur dulu", summary: "Cari bagian yang benar-benar lambat, tetapkan target, lalu perbaiki satu per satu.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "n-plus-1", title: "N+1 query", summary: "Query di dalam loop. Perbaiki dengan eager loading supaya jumlah query tetap, berapa pun datanya.", areas: ["backend"], level: "required", ready: true },
			{ slug: "when-to-cache", title: "Kapan butuh cache", summary: "Ukur dulu, perbaiki query dulu, baru cache dengan TTL dan key yang menyertakan semua pembeda.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "cache-invalidation", title: "Cache invalidation", summary: "Hapus cache terkait setelah commit saat data berubah, dengan TTL sebagai pengaman.", areas: ["frontend", "backend"], level: "advanced", ready: true },
			{ slug: "redis", title: "Redis", summary: "Penyimpanan di memori untuk cache, sesi, rate limit, lock, dan queue. Data penting tetap di database.", areas: ["backend"], level: "important", ready: true },
			{ slug: "cdn", title: "CDN", summary: "File statis disajikan dari server terdekat dengan cache panjang. Halaman pribadi jangan di-cache publik.", areas: ["frontend", "backend"], level: "important", ready: true },
		],
	},
	{
		slug: "ui",
		title: "Tampilan (UI)",
		summary: "Tampilan yang rapi, seragam, dan mudah dipakai di ponsel, tanpa harus jadi desainer.",
		subtopics: [
			{ slug: "component-library", title: "Pilih library komponen", summary: "Satu library untuk seluruh aplikasi, dan aturannya ditulis supaya AI tidak membuat tombol baru di setiap halaman.", areas: ["frontend"], level: "required", ready: true },
			{ slug: "design-tokens", title: "Warna, huruf & jarak", summary: "Semua warna dan ukuran di satu file, dinamai menurut fungsinya, dan kontrasnya sudah diuji.", areas: ["frontend"], level: "required", ready: true },
			{ slug: "layout", title: "Susunan dari ponsel", summary: "Rancang untuk layar 360 piksel dulu, lalu tambah ruang untuk layar yang lebih lebar.", areas: ["frontend"], level: "required", ready: true },
			{ slug: "visual-hierarchy", title: "Susunan & penekanan", summary: "Satu pertanyaan pengguna, satu hal yang menonjol, dan satu aksi utama di setiap layar.", areas: ["frontend"], level: "important", ready: true },
			{ slug: "tables-lists", title: "Tabel & daftar", summary: "Daftar untuk dibaca, tabel untuk dibandingkan. Angka rata kanan, dan tetap terbaca di ponsel.", areas: ["frontend"], level: "important", ready: true },
			{ slug: "ui-text", title: "Teks tombol & pesan", summary: "Tombol menyebut aksinya, error menyebut jalan keluarnya, dan satu benda punya satu nama.", areas: ["frontend"], level: "required", ready: true },
		],
	},
	{
		slug: "frontend",
		title: "Frontend Dasar",
		summary: "Hal mendasar di sisi tampilan yang sering terlewat saat ngoding cepat.",
		subtopics: [
			{ slug: "rendering", title: "Rendering", summary: "Static untuk yang sama bagi semua orang, server untuk data per pengguna, client hanya untuk bagian interaktif.", areas: ["frontend"], level: "required", ready: true },
			{ slug: "component-structure", title: "Memecah komponen", summary: "Halaman mengambil data dan menyusun, setiap bagian punya satu tugas, dan hanya yang interaktif dikirim ke browser.", areas: ["frontend"], level: "required", ready: true },
			{ slug: "api-client", title: "Menghubungi API", summary: "Satu fungsi untuk semua request, dan satu cara menangani 401, 403, 409, 422, serta koneksi putus.", areas: ["frontend"], level: "required", ready: true },
			{ slug: "state", title: "State", summary: "Data server lewat fetching, filter di URL, state lokal untuk tampilan, store global hanya jika perlu.", areas: ["frontend"], level: "important", ready: true },
			{ slug: "forms", title: "Form & validasi", summary: "Label jelas, error di dekat field, tombol mati saat mengirim, dan validasi ulang di server.", areas: ["frontend"], level: "required", ready: true },
			{ slug: "loading-error-states", title: "Loading & error state", summary: "Selalu siapkan empat keadaan: loading (skeleton), kosong, error dengan Coba lagi, dan berhasil.", areas: ["frontend"], level: "required", ready: true },
			{ slug: "javascript-size", title: "Memperkecil JavaScript", summary: "Ukur per halaman, cari library terbesar, lalu pindahkan ke server atau muat saat dibutuhkan.", areas: ["frontend"], level: "important", ready: true },
			{ slug: "accessibility", title: "Aksesibilitas", summary: "Elemen HTML asli, bisa dipakai dengan keyboard, fokus terlihat, kontras cukup, dan ada alt.", areas: ["frontend"], level: "important", ready: true },
			{ slug: "seo-sharing", title: "SEO & pratinjau link", summary: "Judul, keterangan, dan gambar sudah ada di HTML dari server, supaya terbaca Google dan WhatsApp.", areas: ["frontend"], level: "important", ready: true },
		],
	},
	{
		slug: "mobile",
		title: "Aplikasi mobile",
		summary: "Yang berbeda saat aplikasimu dipasang di HP: token, izin, koneksi putus, push, versi lama yang tetap dipakai, dan rilis ke toko aplikasi.",
		subtopics: [
			{ slug: "choose-app", title: "Perlu aplikasi atau tidak", summary: "Web, PWA, Expo, Flutter, atau native. Mulai dari yang paling ringan, dan backend-nya tetap sama.", areas: ["general"], level: "required", ready: true },
			{ slug: "plan", title: "Rancangan mobile", summary: "Layar mana yang masuk, izin apa yang diminta, dan apa yang terjadi saat tidak ada sinyal.", areas: ["general"], level: "required", ready: true },
			{ slug: "screens", title: "Layar & navigasi", summary: "Tab, tumpukan layar, gerakan kembali, keyboard, dan daftar panjang yang tetap ringan.", areas: ["frontend"], level: "required", ready: true },
			{ slug: "login", title: "Login & token", summary: "Token di Keychain atau Keystore, ditukar satu per satu, dan sinyal putus tidak mengeluarkan pengguna.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "permissions", title: "Izin perangkat", summary: "Minta saat fiturnya dipakai, dan sediakan jalan lain kalau ditolak.", areas: ["frontend"], level: "required", ready: true },
			{ slug: "offline", title: "Saat sinyal putus", summary: "Tampilkan data terakhir, antrekan aksi yang aman ditunda, dan uang selalu harus online.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "push-notifications", title: "Push notification", summary: "Satu token per HP, dikirim lewat job, tanpa data pribadi, dan token mati dihapus.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "deep-links", title: "Deep link", summary: "Satu alamat untuk web dan aplikasi, dengan bukti di domain bahwa aplikasinya resmi.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "app-updates", title: "Update & versi lama", summary: "Bug kecil diperbaiki tanpa lewat toko, dan versi lama tetap jalan sampai waktunya.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "build-signing", title: "Build & kunci", summary: "APK atau AAB, profil per environment, dan kunci penanda tangan yang tidak boleh hilang.", areas: ["general"], level: "required", ready: true },
			{ slug: "store-release", title: "Rilis ke toko aplikasi", summary: "Akun, masa tes, akun demo, dan aturan pembayaran yang membuat rilis tertunda.", areas: ["general"], level: "important", ready: true },
			{ slug: "device-testing", title: "Tes di HP asli", summary: "HP murah, mode pesawat, pasang di atas versi lama, dan laporan crash yang terbaca.", areas: ["general"], level: "important", ready: true },
		],
	},
	{
		slug: "ai-features",
		title: "Fitur AI",
		summary: "Memasang AI di dalam aplikasimu dengan LangChain dan LangGraph: tool, persetujuan, riwayat, jawaban dari dokumen, biaya, dan cara mengujinya.",
		subtopics: [
			{ slug: "choose", title: "Perlu AI atau tidak", summary: "Kode biasa, satu panggilan model, alur tetap, atau agent. Mulai dari yang paling sederhana.", areas: ["general"], level: "required", ready: true },
			{ slug: "plan", title: "Rancangan fitur AI", summary: "Data apa yang dikirim, apa yang boleh dilakukan, batasnya, dan apa jadinya kalau AI mati.", areas: ["general"], level: "required", ready: true },
			{ slug: "structured-output", title: "Teks jadi data", summary: "Model mengisi bentuk yang kamu tentukan, lalu kode memeriksa isinya.", areas: ["backend"], level: "required", ready: true },
			{ slug: "tools", title: "Tool untuk AI", summary: "AI memanggil service yang sudah ada, dan pemiliknya selalu dari sesi.", areas: ["backend"], level: "required", ready: true },
			{ slug: "graph", title: "Alur dengan LangGraph", summary: "State, node, dan cabang yang jelas, dengan batas langkah supaya tidak berputar terus.", areas: ["backend"], level: "important", ready: true },
			{ slug: "approval", title: "Persetujuan pengguna", summary: "Alur berhenti sebelum mengubah data, dan bisa dilanjutkan berjam-jam kemudian.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "chat-history", title: "Riwayat percakapan", summary: "Tersimpan di PostgreSQL, pemiliknya dicek, dan yang dikirim ke model hanya yang terbaru.", areas: ["backend"], level: "important", ready: true },
			{ slug: "streaming", title: "Streaming jawaban", summary: "Teks muncul sedikit demi sedikit, bisa dihentikan, dan jelas kapan selesai atau putus.", areas: ["frontend", "backend"], level: "important", ready: true },
			{ slug: "document-answers", title: "Jawaban dari dokumen (RAG)", summary: "Cari potongan yang cocok di pgvector, jawab hanya dari situ, dan tampilkan sumbernya.", areas: ["backend"], level: "advanced", ready: true },
			{ slug: "safety", title: "Keamanan fitur AI", summary: "Anggap model bisa ditipu. Yang menjaga adalah tool, izin, dan persetujuan.", areas: ["frontend", "backend"], level: "required", ready: true },
			{ slug: "cost", title: "Biaya & batas", summary: "Kuota per pengguna, batas token dan langkah, dan model cadangan saat penyedianya mati.", areas: ["backend"], level: "required", ready: true },
			{ slug: "evals", title: "Tes & evaluasi", summary: "Alur diuji dengan model tiruan, mutu jawaban diukur dengan contoh asli.", areas: ["general"], level: "important", ready: true },
		],
	},
	{
		slug: "deployment",
		title: "Deployment & Operasional",
		summary: "Membawa aplikasi ke production, lalu menjaganya tetap hidup.",
		subtopics: [
			{ slug: "hosting", title: "Pilih hosting", summary: "Hosting statis, Vercel, platform yang mengurus server, atau VPS. Ditentukan oleh proses yang harus hidup terus dan siapa yang mengurus servernya.", areas: ["general"], level: "required", ready: true },
			{ slug: "environments", title: "Environment", summary: "Development, staging, dan production memakai kode yang sama, tapi database dan key yang terpisah.", areas: ["general"], level: "required", ready: true },
			{ slug: "ci-cd", title: "CI/CD", summary: "Setiap pull request otomatis di-lint, dites, dan di-build. Main yang lolos langsung di-deploy.", areas: ["general"], level: "important", ready: true },
			{ slug: "docker", title: "Docker", summary: "Multi-stage build, user non-root, versi image dikunci, dan secret tidak pernah masuk image.", areas: ["general"], level: "important", ready: true },
			{ slug: "domain-https", title: "Domain & HTTPS", summary: "DNS ke hosting, HTTPS dengan sertifikat yang diperpanjang otomatis, HTTP dialihkan, lalu HSTS.", areas: ["general"], level: "required", ready: true },
			{ slug: "go-live", title: "Sebelum dibuka", summary: "Satu daftar periksa sebelum pengguna pertama: uang, izin, backup, email, dan alert yang sudah dicoba.", areas: ["general"], level: "required", ready: true },
			{ slug: "logging", title: "Logging", summary: "Log JSON dengan level dan requestId. Password, token, dan data kartu tidak pernah dicatat.", areas: ["general"], level: "required", ready: true },
			{ slug: "monitoring", title: "Monitoring & alert", summary: "Error tracking, uptime check, dan alert yang perlu ditindaklanjuti, supaya tahu sebelum pengguna mengeluh.", areas: ["general"], level: "important", ready: true },
			{ slug: "incidents", title: "Saat ada masalah", summary: "Hentikan kerusakan dulu, kembali ke versi sebelumnya, kabari pengguna, baru cari penyebabnya.", areas: ["general"], level: "required", ready: true },
		],
	},
	{
		slug: "testing",
		title: "Testing",
		summary: "Membuktikan kode bekerja, terutama kode yang ditulis AI.",
		subtopics: [
			{ slug: "what-to-test", title: "Apa yang wajib dites", summary: "Dahulukan yang paling berisiko: uang, izin akses, data penting, dan bug yang pernah terjadi.", areas: ["general"], level: "required", ready: true },
			{ slug: "test-plan", title: "Rencana tes", summary: "Setiap aturan, bentrok, dan izin di dokumen punya tesnya: unit, integration, atau e2e.", areas: ["general"], level: "required", ready: true },
			{ slug: "test-data", title: "Data tes", summary: "Fungsi pembuat data, database yang bersih setiap tes, jam palsu, dan layanan luar tiruan.", areas: ["general"], level: "important", ready: true },
			{ slug: "unit", title: "Unit test", summary: "Uji logika murni seperti harga dan diskon secara terpisah: cepat, tanpa jaringan, termasuk kasus pinggir.", areas: ["general"], level: "important", ready: true },
			{ slug: "integration", title: "Integration test", summary: "Uji endpoint lengkap dengan database tes asli, termasuk memastikan akses yang salah ditolak.", areas: ["general"], level: "important", ready: true },
			{ slug: "e2e", title: "End-to-end test", summary: "Playwright untuk beberapa alur terpenting, dengan selector berdasarkan peran dan tanpa sleep.", areas: ["general"], level: "advanced", ready: true },
		],
	},
];

export function findTopic(slug: string) {
	return topics.find((t) => t.slug === slug);
}

export function findSubtopic(topicSlug: string, subtopicSlug: string) {
	const topic = findTopic(topicSlug);
	const subtopic = topic?.subtopics.find((s) => s.slug === subtopicSlug);
	return topic && subtopic ? { topic, subtopic } : undefined;
}

export const totalSubtopics = topics.reduce((n, t) => n + t.subtopics.length, 0);
export const totalReady = topics.reduce((n, t) => n + t.subtopics.filter((s) => s.ready).length, 0);
