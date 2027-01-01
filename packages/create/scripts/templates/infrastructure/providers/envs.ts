import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function infrastructureEnvsTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath("src/infrastructure/providers/envs.ts"),
		content: `import * as DSCommon from "@duplojs/server/common";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DPath from "@duplojs/lang/path";

export const environment = await DSCommon.environmentVariableOrThrow(
	{
		HOST: DDataStructure.literal([
			"localhost",
			"127.0.0.1",
			"0.0.0.0",
			"::1",
			"::",
		]),
		PORT: DDataStructure.number(),
		ENVIRONMENT: DDataStructure.literal(["DEV", "PROD"]),
	},
	{
		includedEnvironmentFiles: [DPath.declarePath(".env")],
		override: false,
		justRead: true,
	},
);
`,
	};
}
