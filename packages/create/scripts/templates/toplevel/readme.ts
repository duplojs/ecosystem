import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";
import { type PackageName } from "@scripts/normalizePackageName";

export function readmeTemplate(
	projectName: PackageName,
): TemplateEntry {
	const content = `# ${projectName}

TypeScript project built with DuploJS.

Run the project with \`pnpm start\`.
`;

	return {
		content,
		path: DPath.declarePath("README.md"),
	};
}
