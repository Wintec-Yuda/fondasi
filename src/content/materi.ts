import type { MDXContent } from "mdx/types";
import authLogin from "./auth/login.mdx";

// Peta subtopik yang sudah ditulis ke file MDX-nya. Kunci: "<topik>/<subtopik>".
// Setiap kunci di sini harus punya `siap: true` di topics.ts (dicek saat build).
// Import statis, bukan dinamis: validasi prefetch Next.js gagal memuat komponen client dari MDX yang di-import dinamis.
export const materi: Record<string, MDXContent> = {
	"auth/login": authLogin,
};
