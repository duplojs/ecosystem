import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";
import { type PackageName } from "@scripts/normalizePackageName";

export function readmeTemplate(
	projectName: PackageName,
): TemplateEntry {
	const content = `# ${projectName}

TypeScript project built with DuploJS.

Run the project with \`pnpm start\`.

Open the project in VS Code and install the recommended Oxc and TypeScript 7 extensions.
Workspace settings use the project's TypeScript version and apply Oxlint fixes on save.
Initialize business files with \`dentity\`, \`dfact\`, \`daggregate\` and \`dusecase\`.
Inside an entity namespace, use \`dnewtype\` and \`dtaggedobject\` to declare exported NewTypes and tagged objects.
`;

	return {
		content,
		path: DPath.declarePath("README.md"),
	};
}
