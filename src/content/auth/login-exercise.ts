// Kode latihan disimpan di sini, bukan di MDX, supaya indentasinya tidak hilang.
export const exerciseCode = `// app/api/login/route.ts
export async function POST(req: Request) {
  const { email, password } = await req.json();
  const user = await db.user.findUnique({ where: { email } });

  if (!user) {
    return Response.json({ error: "Email tidak terdaftar" }, { status: 404 });
  }
  if (user.password !== md5(password)) {
    return Response.json({ error: "Password salah" }, { status: 401 });
  }

  const token = jwt.sign({ id: user.id, role: user.role }, "rahasia123");
  return Response.json({ token, user });
}

// login-form.tsx
const res = await fetch("/api/login", { method: "POST", body: JSON.stringify(form) });
const data = await res.json();
localStorage.setItem("token", data.token);`;
