// Kode latihan disimpan di sini, bukan di MDX, supaya indentasinya tidak hilang.
export const exerciseCode = `// login.ts
const token = jwt.sign(
  { id: user.id, email: user.email, role: user.role, passwordHash: user.password },
  process.env.JWT_SECRET,
  { expiresIn: "30d" },
);
return Response.json({ token });

// auth-middleware.ts
export function requireUser(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  const payload = jwt.decode(token);
  if (!payload) return res.status(401).end();
  req.user = payload; // termasuk role, dipakai untuk cek admin
  next();
}

// logout-button.tsx
function logout() {
  localStorage.removeItem("token");
  router.push("/login");
}`;
