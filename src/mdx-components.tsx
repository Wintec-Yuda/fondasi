import type { MDXComponents } from "mdx/types";
import { DoDont, QuickPick, Sources } from "@/components/content-blocks";
import { AiPrompt, AnimatedFlow } from "@/components/interactive";
import { RelationDiagram } from "@/components/relation-diagram";
import { DomainMap } from "@/components/domain-map";

const components: MDXComponents = { AnimatedFlow, RelationDiagram, DomainMap, DoDont, QuickPick, AiPrompt, Sources };

export function useMDXComponents(): MDXComponents {
	return components;
}
