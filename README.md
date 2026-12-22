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

Setiap halaman adalah contekan singkat, bukan materi belajar panjang. Bagian utamanya satu bentuk saja, dipilih dari apa yang dicari pembaca:

| Yang dicari | Komponen |
| --- | --- |
| Apa yang terjadi, dari siapa ke siapa | `AnimatedFlow` (alur beranimasi) |
| Harus pilih yang mana | `Questions` (pertanyaan ya/tidak berurutan) |
| Seharusnya terlihat seperti apa | contoh di `src/components/ui-examples.tsx`, atau `ScreenStates` |
| Kodenya ditulis bagaimana | `Compare` (salah dan benar berdampingan, paling lebar 40 huruf per baris) |
| Apa yang dikerjakan lebih dulu | `Steps` (langkah kerja, setiap langkah punya hasil) |

Komponen lain di MDX: `RelationDiagram` (relasi tabel dan uji constraint), `DomainMap` (peta tabel per domain, monolith ↔ microservice), `Deliverable` (contoh dokumen hasil yang bisa disalin), `ScreenStates` (state layar: loading, kosong, error, berhasil), `DoDont` (wajib dan jangan), `QuickPick` (pakai yang mana), `AiPrompt`, dan `Sources`. Ringkasan satu kalimat di `topics.ts` tampil sebagai intinya di atas halaman.

MDX membuang dua spasi pertama di setiap baris atribut. `src/mdx/keep-indentation.mjs` mengembalikannya, supaya YAML dan kode yang disalin tetap utuh.

Aturan AI per topik ada di `src/content/ai-rules.ts` dan bisa diunduh di `/ai-rules/<topic>.md`.

Konvensi: nama file, slug, dan nama di kode memakai bahasa Inggris. Komentar dan isi konten memakai bahasa Indonesia. Rinciannya di `AGENTS.md`.

Pemeriksaan: `npm run lint`, `npx tsc --noEmit`, `npm run build`.
