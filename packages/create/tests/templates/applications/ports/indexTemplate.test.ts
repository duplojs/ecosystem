import * as DCreateTemplates from "@scripts/templates";

describe("applicationsPortsTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.applicationsPortsTemplate();

		expect(result).toStrictEqual({
			path: "src/business/applications/ports/index.ts",
			content: "export {};\n",
		});
	});
});
