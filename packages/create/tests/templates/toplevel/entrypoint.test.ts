import * as DCreateTemplates from "@scripts/templates";

describe("entrypointTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.entrypointTemplate();

		expect(result).toStrictEqual({
			path: "src/index.ts",
			content: "export * from \"./business\";\nexport * from \"./infrastructure\";\n",
		});
	});
});
