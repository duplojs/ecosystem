import { type PackageName } from "@scripts/normalizePackageName";
import { type PackageVersion } from "@scripts/getVersion";
import { type TemplateEntry } from "@scripts/render";
import { packageJsonTemplate } from "./packageJson";
import { pnpmWorkspaceTemplate } from "./pnpmWorkspace";
import { readmeTemplate } from "./readme";
import { tsconfigConfigTemplate } from "./tsconfigConfig";
import { tsconfigDomainTemplate } from "./tsconfigDomain";
import { tsconfigApplicationTemplate } from "./tsconfigApplication";
import { tsconfigInfrastructureTemplate } from "./tsconfigInfrastructure";
import { rolldownTemplate } from "./rolldown";
import { gitignoreTemplate } from "./gitignore";
import { oxlintTemplate } from "./oxlint";
import { commitlintTemplate } from "./commitlint";
import { commitMsgTemplate } from "./commitMsg";
import { prePushTemplate } from "./prePush";
import { envTemplate } from "./env";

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
		envTemplate(),
		readmeTemplate(projectName),
		tsconfigConfigTemplate(),
		tsconfigDomainTemplate(),
		tsconfigApplicationTemplate(),
		tsconfigInfrastructureTemplate(),
		rolldownTemplate(),
		gitignoreTemplate(),
		oxlintTemplate(),
		commitlintTemplate(),
		commitMsgTemplate(),
		prePushTemplate(),
	];
}
