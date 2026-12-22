import type { MDXComponents } from "mdx/types";
import { DoDont, QuickPick, Sources } from "@/components/content-blocks";
import { AiPrompt, AnimatedFlow } from "@/components/interactive";
import { RelationDiagram } from "@/components/relation-diagram";
import { DomainMap } from "@/components/domain-map";
import { Deliverable } from "@/components/deliverable";
import { ScreenStates } from "@/components/screen-states";
import { Compare } from "@/components/compare";
import { Questions } from "@/components/questions";
import { Steps } from "@/components/steps";
import {
	ComponentsExample,
	EmailExample,
	HierarchyExample,
	KeyboardExample,
	LayoutExample,
	MobileFormExample,
	TableExample,
	TextExample,
	TokensExample,
} from "@/components/ui-examples";

const components: MDXComponents = {
	AnimatedFlow,
	Questions,
	Compare,
	Steps,
	RelationDiagram,
	DomainMap,
	Deliverable,
	ScreenStates,
	DoDont,
	QuickPick,
	AiPrompt,
	Sources,
	ComponentsExample,
	EmailExample,
	HierarchyExample,
	KeyboardExample,
	LayoutExample,
	MobileFormExample,
	TableExample,
	TextExample,
	TokensExample,
};

export function useMDXComponents(): MDXComponents {
	return components;
}
