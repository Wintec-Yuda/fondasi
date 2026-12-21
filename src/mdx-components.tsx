import type { MDXComponents } from "mdx/types";
import { Callout, FiveWOneH, Flow, Question, Sources } from "@/components/content-blocks";
import { AiChecklist, AiPrompt, Exercise } from "@/components/interactive";

const components: MDXComponents = { FiveWOneH, Question, Flow, Callout, Sources, AiPrompt, AiChecklist, Exercise };

export function useMDXComponents(): MDXComponents {
	return components;
}
