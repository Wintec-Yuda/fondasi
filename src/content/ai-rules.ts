// Aturan siap pakai untuk file instruksi AI (CLAUDE.md, AGENTS.md, .cursorrules, copilot-instructions.md).
// Satu berkas per topik. Topik tanpa aturan tidak menampilkan tombol unduh.

export const aiRules: Record<string, string> = {
	auth: `# Aturan autentikasi

Sumber: Fondasi (https://fondasi.vercel.app/auth), merangkum OWASP Cheat Sheet Series.
Terapkan aturan ini setiap kali menulis atau mengubah kode login, register, logout, sesi, reset password, login sosial, 2FA, dan kelola akun.
Angka bertanda (contoh) boleh diganti pemilik aplikasi. Jika proyek punya docs/auth-rules.md, dokumen itu yang berlaku.

## Password
- Minimal 15 karakter untuk semua akun, semua karakter boleh, tanpa aturan wajib huruf besar atau simbol. Tolak password yang ada di daftar password bocor.
- Hash password dengan argon2id. Jika tidak tersedia, pakai bcrypt dengan cost minimal 10 dan tolak password yang lebih dari 72 byte. Jangan memotongnya diam-diam.
- Jangan pernah menyimpan password apa adanya, mengenkripsinya, atau memakai MD5, SHA-1, atau SHA-256 polos.
- Jangan pernah menulis password, token, atau hash password ke log, dan jangan mengembalikan hash password di respons API.

## Login
- Pesan gagal login selalu sama: "Email atau password salah". Jangan bedakan email tidak terdaftar dan password salah.
- Jika email tidak ditemukan, tetap jalankan verifikasi hash terhadap hash palsu supaya waktu respons tidak membocorkan apakah email terdaftar.
- Batasi percobaan login per IP dan per akun, 5 per menit (contoh). Utamakan jeda bertahap atau CAPTCHA daripada mengunci akun secara permanen.
- Setelah password benar, cek status akun: pending ditawari kirim ulang aktivasi, suspended ditolak. Jangan sebut status itu kalau password salah.
- Validasi dan normalisasi input di server (misalnya email diubah ke huruf kecil dan di-trim).

## Sesi
- Untuk aplikasi web, gunakan sesi di server dengan cookie HttpOnly, Secure, dan SameSite=Lax. Jangan menyimpan token login di localStorage.
- Buat ID sesi baru setelah login berhasil untuk mencegah session fixation.
- Umur sesi 30 hari untuk pengguna biasa. Untuk admin 24 jam, atau 1 jam tidak aktif.
- Status akun dicek di setiap request. Memblokir akun langsung mencabut semua sesinya.
- Logout menghapus sesi di server, bukan hanya menghapus cookie di browser.
- Setelah password diganti, cabut semua sesi lain. Setelah password di-reset, cabut semua sesi.

## Token dan JWT
- Jangan memilih JWT hanya karena populer. Untuk aplikasi web milik sendiri, sesi di server dengan cookie HttpOnly lebih sederhana dan mudah dicabut.
- Jika memakai JWT: selalu verify tanda tangan (jangan hanya decode), kunci daftar algoritma yang diterima, dan periksa exp, iss, serta aud.
- Token akses berlaku 15 menit (contoh). Refresh token disimpan di server, dirotasi setiap dipakai, dan dicabut saat logout.
- Payload token hanya berisi ID pengguna dan data yang tidak rahasia, karena isinya bisa dibaca siapa pun.
- Secret atau kunci privat penanda tangan diambil dari environment variable, panjang, dan acak.
- Untuk aplikasi mobile, simpan token di Keychain (iOS) atau Keystore (Android).

## Register, verifikasi email, dan reset password
- Jangan membocorkan apakah sebuah email sudah terdaftar. Register, lupa password, kirim ulang, dan ganti email selalu membalas pesan yang sama dengan waktu respons yang mirip.
- Akun baru berstatus pending dan tidak mendapat sesi sampai diaktifkan. Jangan login otomatis setelah daftar.
- Membuka link aktivasi (GET) tidak mengubah apa pun. Aktivasi lewat POST setelah pengguna memasukkan password yang dibuat saat daftar.
- Token verifikasi dan reset dibuat dengan generator acak kriptografis, disimpan dalam bentuk hash, dan hanya bisa dipakai sekali. Aktivasi berlaku 24 jam, reset password 1 jam (contoh). Permintaan baru mematikan yang lama.
- Reset password tidak membuat login otomatis dan tidak mematikan 2FA. Akun tanpa password boleh membuat password lewat link ini.
- Kirim email melalui queue atau background job, bukan di dalam request pengguna.

## Login sosial (OAuth)
- Authorization Code dengan PKCE, state, dan nonce. Validasi tanda tangan, iss, aud, exp, dan nonce di ID token.
- Kenali akun dari iss + sub, bukan email. Jangan menggabungkan akun otomatis karena emailnya sama.
- Email sudah dimiliki akun aktif: minta pengguna masuk dengan cara lama, lalu menautkan. Milik akun pending: hapus pendaftaran lama itu. Akun baru hanya jika email_verified true.
- Periksa pengaturan bawaan library. Better Auth: disableImplicitLinking, requireEmailVerification, dan revokeSessionsOnPasswordReset diisi true.

## 2FA dan passkey
- Wajib untuk admin. Password dan Google tetap diminta kode jika 2FA aktif. Passkey dengan user verification tidak perlu kode lagi.
- Sebelum kode benar, sesi tidak boleh mengakses apa pun selain halaman kode. Batasi 5 percobaan per 15 menit (contoh).
- Secret TOTP disimpan terenkripsi, kode yang sudah dipakai ditolak, kode pemulihan disimpan sebagai hash.
- Kalau semua faktor hilang: beri tahu semua kontak akun dan tunggu 3 hari (contoh) sebelum 2FA dimatikan.

## Kelola akun
- Ganti password, ganti email, tautkan atau lepas login sosial, 2FA, dan hapus akun butuh verifikasi ulang yang berlaku 10 menit (contoh).
- Akun tanpa password dan passkey diverifikasi ulang dengan kode ke email sekarang.
- Email baru berganti setelah link di alamat baru dikonfirmasi. Alamat lama diberi tahu.
- Cara masuk terakhir tidak bisa dilepas. Hapus akun tersedia di dalam aplikasi.

## Umum
- Utamakan library atau fitur auth bawaan framework yang sudah teruji. Jangan menulis algoritma kriptografi sendiri.
- Periksa hak akses di server pada setiap request. Menyembunyikan tombol di UI bukan pengamanan.
- Semua halaman dan API yang berhubungan dengan auth hanya boleh diakses lewat HTTPS.
`,
};
