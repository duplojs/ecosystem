import { type TemplateEntry } from "@scripts/render";
import { applicationsEntries } from "./applications";
import { domainsEntries } from "./domains";
import { infrastructureEntries } from "./infrastructure";
import { businessTemplate, toplevelEntries, type ToplevelEntriesParams } from "./toplevel";

export function templateEntries(params: ToplevelEntriesParams): readonly TemplateEntry[] {
	return [
		...toplevelEntries(params),
		businessTemplate(),
		...domainsEntries(),
		...applicationsEntries(),
		...infrastructureEntries(),
	];
}
