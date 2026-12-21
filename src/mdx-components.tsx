import type { MDXComponents } from "mdx/types";
import { DoDont, QuickPick, Sources } from "@/components/content-blocks";
import { AiPrompt, AnimatedFlow } from "@/components/interactive";
import { RelationDiagram } from "@/components/relation-diagram";

const components: MDXComponents = { AnimatedFlow, RelationDiagram, DoDont, QuickPick, AiPrompt, Sources };

export function useMDXComponents(): MDXComponents {
	return components;
}
