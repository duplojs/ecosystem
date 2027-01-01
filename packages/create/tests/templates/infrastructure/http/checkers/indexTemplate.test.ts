import * as DCreateTemplates from "@scripts/templates";

describe("infrastructureHttpCheckersTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.infrastructureHttpCheckersTemplate();

		expect(result).toStrictEqual({
			path: "src/infrastructure/http/checkers/index.ts",
			content: "export {};\n",
		});
	});
});
