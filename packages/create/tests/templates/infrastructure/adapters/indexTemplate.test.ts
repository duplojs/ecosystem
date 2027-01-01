import * as DCreateTemplates from "@scripts/templates";

describe("infrastructureAdaptersTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.infrastructureAdaptersTemplate();

		expect(result).toStrictEqual({
			path: "src/infrastructure/adapters/index.ts",
			content: "export {};\n",
		});
	});
});
