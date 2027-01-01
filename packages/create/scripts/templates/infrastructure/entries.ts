import { type TemplateEntry } from "@scripts/render";
import { infrastructureAdaptersTemplate } from "./adapters";
import { infrastructureCommandsTemplate } from "./commands";
import { infrastructureProvidersTemplate, infrastructureEnvsTemplate } from "./providers";
import { infrastructureUseCasesTemplate } from "./useCases";
import { infrastructureHttpEntries } from "./http";

export function infrastructureEntries(): readonly TemplateEntry[] {
	return [
		infrastructureAdaptersTemplate(),
		infrastructureCommandsTemplate(),
		infrastructureProvidersTemplate(),
		infrastructureEnvsTemplate(),
		infrastructureUseCasesTemplate(),
		...infrastructureHttpEntries(),
	];
}
