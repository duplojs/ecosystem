import { type PackageName } from "@scripts/normalizePackageName";
import { type PackageVersion } from "@scripts/getVersion";
import { type TemplateEntry } from "@scripts/render";
import { packageJsonTemplate } from "./packageJson";
import { pnpmWorkspaceTemplate } from "./pnpmWorkspace";
import { readmeTemplate } from "./readme";
import { tsconfigTemplate } from "./tsconfig";
import { oxlintTemplate } from "./oxlint";
import { commitlintTemplate } from "./commitlint";
import { commitMsgTemplate } from "./commitMsg";
import { prePushTemplate } from "./prePush";

export interface ToplevelEntriesParams {
	projectName: PackageName;
	packageVersion: PackageVersion;
}

export function toplevelEntries(
	{
		projectName,
		packageVersion,
	}: ToplevelEntriesParams,
): readonly TemplateEntry[] {
	return [
		packageJsonTemplate(
			projectName,
			packageVersion,
		),
		pnpmWorkspaceTemplate(),
		readmeTemplate(projectName),
		tsconfigTemplate(),
		oxlintTemplate(),
		commitlintTemplate(),
		commitMsgTemplate(),
		prePushTemplate(),
	];
}
