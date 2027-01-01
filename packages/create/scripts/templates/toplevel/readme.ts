import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";
import { type PackageName } from "@scripts/normalizePackageName";

export function readmeTemplate(
	projectName: PackageName,
): TemplateEntry {
	const content = `# ${projectName}

TypeScript project built with DuploJS.

## Getting started

Use Node.js 24.18.0 or newer and pnpm.
Dependencies are installed during project creation. After cloning the project, run \`pnpm install\`.

Start the HTTP server from the project directory:

\`\`\`sh
pnpm start
\`\`\`

The health route is available at \`http://localhost:1506/health\` with the default configuration.

## Commands

| Command | Description |
| --- | --- |
| \`pnpm install\` | Install the project dependencies. |
| \`pnpm start\` | Run the HTTP server from its TypeScript entrypoint with TSX. |
| \`pnpm build:sdk\` | Generate HTTP route types in \`dist/sdk/routes\` and shared domain slices in \`dist/sdk/slices\`. |
| \`pnpm test:types\` | Check the types of the application and configuration files. |
| \`pnpm test:lint\` | Check the code with Oxlint. |
| \`pnpm test:lint --fix\` | Apply automatic Oxlint fixes. |

## Environment

The versioned \`.env\` file provides the development defaults:

\`\`\`dotenv
HOST=localhost
PORT=1506
ENVIRONMENT=DEV
\`\`\`

The provider in \`src/infrastructure/providers/envs.ts\` loads and validates these values.
Existing process variables take precedence over \`.env\`.
The \`.env.local\` file is ignored by Git.

## Editor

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
