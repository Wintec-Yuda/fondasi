import type { MDXComponents } from "mdx/types";
import { DoDont, QuickPick, Sources } from "@/components/content-blocks";
import { AiPrompt, AnimatedFlow } from "@/components/interactive";

const components: MDXComponents = { AnimatedFlow, DoDont, QuickPick, AiPrompt, Sources };

export function useMDXComponents(): MDXComponents {
	return components;
}
