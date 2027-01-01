import * as DCreateTemplates from "@scripts/templates";

describe("infrastructureEnvsTemplate", () => {
	it("loads and validates the environment without overriding process values", () => {
		const result = DCreateTemplates.infrastructureEnvsTemplate();

		expect(result).toStrictEqual({
			path: "src/infrastructure/providers/envs.ts",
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
		});
	});
});
