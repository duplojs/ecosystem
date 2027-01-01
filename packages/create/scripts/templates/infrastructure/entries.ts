import { type TemplateEntry } from "@scripts/render";
import { infrastructureAdaptersTemplate } from "./adapters";
import { infrastructureCommandsTemplate } from "./commands";
import { infrastructureProvidersTemplate } from "./providers";
import { infrastructureUseCasesTemplate } from "./useCases";
import { infrastructureHttpEntries } from "./http";
import { infrastructureIndexTemplate } from "./indexTemplate";

export function infrastructureEntries(): readonly TemplateEntry[] {
	return [
		infrastructureAdaptersTemplate(),
		infrastructureCommandsTemplate(),
		infrastructureProvidersTemplate(),
		infrastructureUseCasesTemplate(),
		...infrastructureHttpEntries(),
		infrastructureIndexTemplate(),
	];
}
