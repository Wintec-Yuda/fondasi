import { aiRules } from "@/content/ai-rules";

export function generateStaticParams() {
	return Object.keys(aiRules).map((topic) => ({ file: `${topic}.md` }));
}

export async function GET(_req: Request, ctx: RouteContext<"/ai-rules/[file]">) {
	const { file } = await ctx.params;
	const topic = file.replace(/\.md$/, "");
	const rules = file.endsWith(".md") ? aiRules[topic] : undefined;
	if (!rules) return new Response("Tidak ditemukan", { status: 404 });
	return new Response(rules, {
		headers: {
			"content-type": "text/markdown; charset=utf-8",
			"content-disposition": `attachment; filename="fondasi-ai-rules-${topic}.md"`,
		},
	});
}
