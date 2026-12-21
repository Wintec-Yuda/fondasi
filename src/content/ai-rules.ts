// Aturan siap pakai untuk file instruksi AI (CLAUDE.md, AGENTS.md, .cursorrules, copilot-instructions.md).
// Satu berkas per topik. Topik tanpa aturan tidak menampilkan tombol unduh.

export const aiRules: Record<string, string> = {
	auth: `# Aturan autentikasi

Sumber: Fondasi (https://fondasi.vercel.app/auth), merangkum OWASP Cheat Sheet Series.
Terapkan aturan ini setiap kali menulis atau mengubah kode login, register, logout, sesi, dan reset password.

## Password
- Hash password dengan argon2id. Jika tidak tersedia, pakai bcrypt dengan cost minimal 10.
- Jangan pernah menyimpan password apa adanya, mengenkripsinya, atau memakai MD5, SHA-1, atau SHA-256 polos.
- Jangan pernah menulis password, token, atau hash password ke log, dan jangan mengembalikan hash password di respons API.

## Login
- Pesan gagal login selalu sama: "Email atau password salah". Jangan bedakan email tidak terdaftar dan password salah.
- Jika email tidak ditemukan, tetap jalankan verifikasi hash terhadap hash palsu supaya waktu respons tidak membocorkan apakah email terdaftar.
- Batasi percobaan login per IP dan per akun. Utamakan jeda bertahap atau CAPTCHA daripada mengunci akun secara permanen.
- Validasi dan normalisasi input di server (misalnya email diubah ke huruf kecil dan di-trim).

## Sesi
- Untuk aplikasi web, gunakan sesi di server dengan cookie HttpOnly, Secure, dan SameSite=Lax. Jangan menyimpan token login di localStorage.
- Buat ID sesi baru setelah login berhasil untuk mencegah session fixation.
- Sesi punya batas waktu tidak aktif dan batas waktu maksimal.
- Logout menghapus sesi di server, bukan hanya menghapus cookie di browser.
- Setelah password diganti atau di-reset, cabut semua sesi lain milik pengguna itu.

## Token dan JWT
- Jangan memilih JWT hanya karena populer. Untuk aplikasi web milik sendiri, sesi di server dengan cookie HttpOnly lebih sederhana dan mudah dicabut.
- Jika memakai JWT: selalu verify tanda tangan (jangan hanya decode), kunci daftar algoritma yang diterima, dan periksa exp, iss, serta aud.
- Token akses berlaku pendek, dalam hitungan menit. Refresh token disimpan di server, dirotasi setiap dipakai, dan dicabut saat logout.
- Payload token hanya berisi ID pengguna dan data yang tidak rahasia, karena isinya bisa dibaca siapa pun.
- Secret atau kunci privat penanda tangan diambil dari environment variable, panjang, dan acak.
- Untuk aplikasi mobile, simpan token di Keychain (iOS) atau Keystore (Android).

## Register, verifikasi email, dan reset password
- Jangan membocorkan apakah sebuah email sudah terdaftar. Untuk lupa password, selalu tampilkan pesan yang sama.
- Token verifikasi dan reset dibuat dengan generator acak kriptografis, disimpan dalam bentuk hash, hanya bisa dipakai sekali, dan punya batas waktu singkat.
- Kirim email melalui queue atau background job, bukan di dalam request pengguna.

## Umum
- Utamakan library atau fitur auth bawaan framework yang sudah teruji. Jangan menulis algoritma kriptografi sendiri.
- Periksa hak akses di server pada setiap request. Menyembunyikan tombol di UI bukan pengamanan.
- Semua halaman dan API yang berhubungan dengan auth hanya boleh diakses lewat HTTPS.
`,
};
