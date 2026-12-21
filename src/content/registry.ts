import type { MDXContent } from "mdx/types";
import auth2faPasskey from "./auth/2fa-passkey.mdx";
import authEmailVerification from "./auth/email-verification.mdx";
import authLogin from "./auth/login.mdx";
import authLogout from "./auth/logout.mdx";
import authOauth from "./auth/oauth.mdx";
import authPasswordReset from "./auth/password-reset.mdx";
import authRegister from "./auth/register.mdx";
import authSessionVsJwt from "./auth/session-vs-jwt.mdx";
import authorizationDataOwnership from "./authorization/data-ownership.mdx";
import authorizationMultiTenant from "./authorization/multi-tenant.mdx";
import authorizationRbac from "./authorization/rbac.mdx";
import authorizationServerSideChecks from "./authorization/server-side-checks.mdx";
import securityCors from "./security/cors.mdx";
import securityCsrf from "./security/csrf.mdx";
import securityInputValidation from "./security/input-validation.mdx";
import securityPasswordHashing from "./security/password-hashing.mdx";
import securityRateLimiting from "./security/rate-limiting.mdx";
import securitySecrets from "./security/secrets.mdx";
import securitySecurityHeaders from "./security/security-headers.mdx";
import securitySqlInjection from "./security/sql-injection.mdx";
import securityXss from "./security/xss.mdx";

// Peta subtopik yang sudah ditulis ke file MDX-nya. Kunci: "<topic>/<subtopic>". Dibuat ulang oleh skrip, urut abjad.
// Setiap kunci di sini harus punya `ready: true` di topics.ts (dicek saat render).
// Import statis, bukan dinamis: validasi prefetch Next.js gagal memuat komponen client dari MDX yang di-import dinamis.
export const contentRegistry: Record<string, MDXContent> = {
	"auth/2fa-passkey": auth2faPasskey,
	"auth/email-verification": authEmailVerification,
	"auth/login": authLogin,
	"auth/logout": authLogout,
	"auth/oauth": authOauth,
	"auth/password-reset": authPasswordReset,
	"auth/register": authRegister,
	"auth/session-vs-jwt": authSessionVsJwt,
	"authorization/data-ownership": authorizationDataOwnership,
	"authorization/multi-tenant": authorizationMultiTenant,
	"authorization/rbac": authorizationRbac,
	"authorization/server-side-checks": authorizationServerSideChecks,
	"security/cors": securityCors,
	"security/csrf": securityCsrf,
	"security/input-validation": securityInputValidation,
	"security/password-hashing": securityPasswordHashing,
	"security/rate-limiting": securityRateLimiting,
	"security/secrets": securitySecrets,
	"security/security-headers": securitySecurityHeaders,
	"security/sql-injection": securitySqlInjection,
	"security/xss": securityXss,
};
