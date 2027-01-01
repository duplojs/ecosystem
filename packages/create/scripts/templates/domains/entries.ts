import { type TemplateEntry } from "@scripts/render";
import { domainsAggregatesTemplate } from "./aggregates";
import { domainsEntitiesTemplate } from "./entities";
import { domainsRefinementsTemplate } from "./refinements";
import { domainsRepositoriesTemplate } from "./repositories";
import { domainsTypesTemplate } from "./types";
import { domainsIndexTemplate } from "./indexTemplate";

export function domainsEntries(): readonly TemplateEntry[] {
	return [
		domainsAggregatesTemplate(),
		domainsEntitiesTemplate(),
		domainsRefinementsTemplate(),
		domainsRepositoriesTemplate(),
		domainsTypesTemplate(),
		domainsIndexTemplate(),
	];
}
