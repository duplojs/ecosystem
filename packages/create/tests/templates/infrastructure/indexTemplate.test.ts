import * as DCreateTemplates from "@scripts/templates";

describe("infrastructureIndexTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.infrastructureIndexTemplate();

		expect(result).toStrictEqual({
			path: "src/infrastructure/index.ts",
			content: "export * from \"./adapters\";\nexport * from \"./commands\";\nexport * from \"./providers\";\nexport * from \"./useCases\";\nexport * from \"./http\";\n",
		});
	});
});
