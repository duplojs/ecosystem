import { type TemplateEntry } from "@scripts/render";
import { applicationsPortsTemplate } from "./ports";
import { applicationsUseCasesTemplate } from "./useCases";
import { applicationsIndexTemplate } from "./indexTemplate";

export function applicationsEntries(): readonly TemplateEntry[] {
	return [
		applicationsPortsTemplate(),
		applicationsUseCasesTemplate(),
		applicationsIndexTemplate(),
	];
}
