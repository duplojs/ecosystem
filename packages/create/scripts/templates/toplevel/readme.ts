import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";
import { type PackageName } from "@scripts/normalizePackageName";

export function readmeTemplate(
	projectName: PackageName,
): TemplateEntry {
	const content = `# ${projectName}

TypeScript project built with DuploJS.
`;

	return {
		content,
		path: DPath.declarePath("README.md"),
	};
}
