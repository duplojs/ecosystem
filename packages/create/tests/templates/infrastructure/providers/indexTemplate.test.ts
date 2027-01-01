import * as DCreateTemplates from "@scripts/templates";

describe("infrastructureProvidersTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.infrastructureProvidersTemplate();

		expect(result).toStrictEqual({
			path: "src/infrastructure/providers/index.ts",
			content: "export * from \"./envs\";\n",
		});
	});
});
