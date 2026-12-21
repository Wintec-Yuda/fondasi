# Fondasi

Fundamental untuk vibe coding. Panduan berbahasa Indonesia tentang hal mendasar dalam membuat website dan aplikasi: apa itu, kenapa perlu, kapan dipakai, pilihan terbaiknya, dan cara meminta serta memeriksa kode buatan AI.

## Menjalankan di lokal

```bash
npm install
npm run dev
```

## Menambah materi

1. Tulis isi subtopik di `src/content/<topik>/<subtopik>.mdx`. Contoh lengkap: `src/content/auth/login.mdx`.
2. Daftarkan file itu di `src/content/materi.ts`.
3. Tandai subtopiknya `siap: true` di `src/content/topics.ts`.

Komponen yang bisa dipakai di MDX: `W5H` dan `W`, `Alur`, `Callout`, `PromptAI`, `CekAI`, `Latihan`, dan `Sumber`. Kode latihan yang panjang disimpan di file `.ts` terpisah supaya indentasinya tidak hilang.

Aturan AI per topik ada di `src/content/aturan.ts` dan bisa diunduh di `/aturan-ai/<topik>.md`.

Pemeriksaan: `npm run lint`, `npx tsc --noEmit`, `npm run build`.
