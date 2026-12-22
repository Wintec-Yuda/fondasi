# Fondasi

Fundamental untuk vibe coding. Contekan berbahasa Indonesia untuk hal-hal mendasar dalam membuat website dan aplikasi, dari merancang app (Core) sampai testing. Setiap halaman cukup dilihat sekilas sebelum membuat fitur: alurnya, yang wajib dan yang jangan, lalu prompt AI yang siap disalin.

## Menjalankan di lokal

```bash
npm install
npm run dev
```

## Menambah materi

1. Tulis isi subtopik di `src/content/<topic>/<subtopic>.mdx`. Contoh lengkap: `src/content/auth/login.mdx`.
2. Daftarkan file itu di `src/content/registry.ts`.
3. Tandai subtopiknya `ready: true` di `src/content/topics.ts`, dan isi `areas`: `["frontend"]`, `["backend"]`, keduanya, atau `["general"]`.

Setiap halaman adalah contekan singkat, bukan materi belajar panjang. Komponen yang bisa dipakai di MDX: `AnimatedFlow` (alur beranimasi), `RelationDiagram` (relasi tabel dan uji constraint), `DomainMap` (peta tabel per domain, monolith ↔ microservice), `Deliverable` (contoh dokumen hasil yang bisa disalin), `ScreenStates` (state layar: loading, kosong, error, berhasil), `DoDont` (wajib dan jangan), `QuickPick` (pakai yang mana), `AiPrompt`, dan `Sources`. Ringkasan satu kalimat di `topics.ts` tampil sebagai intinya di atas halaman.

Aturan AI per topik ada di `src/content/ai-rules.ts` dan bisa diunduh di `/ai-rules/<topic>.md`.

Konvensi: nama file, slug, dan nama di kode memakai bahasa Inggris. Komentar dan isi konten memakai bahasa Indonesia. Rinciannya di `AGENTS.md`.

Pemeriksaan: `npm run lint`, `npx tsc --noEmit`, `npm run build`.
