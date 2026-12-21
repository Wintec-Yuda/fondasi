import { aturan } from "@/content/aturan";

export function generateStaticParams() {
	return Object.keys(aturan).map((topik) => ({ berkas: `${topik}.md` }));
}

export async function GET(_req: Request, ctx: RouteContext<"/aturan-ai/[berkas]">) {
	const { berkas } = await ctx.params;
	const topik = berkas.replace(/\.md$/, "");
	const isi = berkas.endsWith(".md") ? aturan[topik] : undefined;
	if (!isi) return new Response("Tidak ditemukan", { status: 404 });
	return new Response(isi, {
		headers: {
			"content-type": "text/markdown; charset=utf-8",
			"content-disposition": `attachment; filename="fondasi-aturan-${topik}.md"`,
		},
	});
}
