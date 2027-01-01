import { type TemplateEntry } from "@scripts/render";
import { infrastructureHttpRoutesTemplate, infrastructureHttpHealthTemplate } from "./routes";
import { infrastructureHttpCheckersTemplate } from "./checkers";
import { infrastructureHttpMainTemplate } from "./main";

export function infrastructureHttpEntries(): readonly TemplateEntry[] {
	return [
		infrastructureHttpRoutesTemplate(),
		infrastructureHttpHealthTemplate(),
		infrastructureHttpCheckersTemplate(),
		infrastructureHttpMainTemplate(),
	];
}
