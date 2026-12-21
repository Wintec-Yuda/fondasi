import type { MDXComponents } from "mdx/types";
import { DoDont, QuickPick, Sources } from "@/components/content-blocks";
import { AiPrompt, AnimatedFlow } from "@/components/interactive";
import { RelationDiagram } from "@/components/relation-diagram";
import { DomainMap } from "@/components/domain-map";
import { Deliverable } from "@/components/deliverable";
import { ScreenStates } from "@/components/screen-states";

const components: MDXComponents = { AnimatedFlow, RelationDiagram, DomainMap, Deliverable, ScreenStates, DoDont, QuickPick, AiPrompt, Sources };

export function useMDXComponents(): MDXComponents {
	return components;
}
