import type { MDXComponents } from "mdx/types";
import { CekAI, Latihan, PromptAI } from "@/components/interaktif";
import { Alur, Callout, Sumber, W, W5H } from "@/components/materi";

const components: MDXComponents = { W5H, W, Alur, Callout, Sumber, PromptAI, CekAI, Latihan };

export function useMDXComponents(): MDXComponents {
	return components;
}
