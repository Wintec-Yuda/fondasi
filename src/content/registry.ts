import type { MDXContent } from "mdx/types";
import authTwoFactorPasskey from "./auth/2fa-passkey.mdx";
import authorizationServerSideChecks from "./authorization/server-side-checks.mdx";
import authEmailVerification from "./auth/email-verification.mdx";
import authLogin from "./auth/login.mdx";
import authLogout from "./auth/logout.mdx";
import authOauth from "./auth/oauth.mdx";
import authPasswordReset from "./auth/password-reset.mdx";
import authRegister from "./auth/register.mdx";
import authSessionVsJwt from "./auth/session-vs-jwt.mdx";

// Peta subtopik yang sudah ditulis ke file MDX-nya. Kunci: "<topic>/<subtopic>".
// Setiap kunci di sini harus punya `ready: true` di topics.ts (dicek saat render).
// Import statis, bukan dinamis: validasi prefetch Next.js gagal memuat komponen client dari MDX yang di-import dinamis.
export const contentRegistry: Record<string, MDXContent> = {
	"auth/login": authLogin,
	"auth/session-vs-jwt": authSessionVsJwt,
	"auth/logout": authLogout,
	"auth/password-reset": authPasswordReset,
	"auth/register": authRegister,
	"auth/email-verification": authEmailVerification,
	"auth/oauth": authOauth,
	"auth/2fa-passkey": authTwoFactorPasskey,
	"authorization/server-side-checks": authorizationServerSideChecks,
};
