import { type TemplateEntry } from "@scripts/render";
import { infrastructureHttpRoutesTemplate } from "./routes";
import { infrastructureHttpCheckersTemplate } from "./checkers";
import { infrastructureHttpTemplate } from "./indexTemplate";

export function infrastructureHttpEntries(): readonly TemplateEntry[] {
	return [
		infrastructureHttpRoutesTemplate(),
		infrastructureHttpCheckersTemplate(),
		infrastructureHttpTemplate(),
	];
}
