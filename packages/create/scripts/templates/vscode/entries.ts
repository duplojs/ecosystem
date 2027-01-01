import { type TemplateEntry } from "@scripts/render";
import { vscodeExtensionsTemplate } from "./extensions";
import { vscodeSettingsTemplate } from "./settings";
import { vscodeSnippetsTemplate } from "./snippets";

export function vscodeEntries(): readonly TemplateEntry[] {
	return [
		vscodeExtensionsTemplate(),
		vscodeSettingsTemplate(),
		vscodeSnippetsTemplate(),
	];
}
