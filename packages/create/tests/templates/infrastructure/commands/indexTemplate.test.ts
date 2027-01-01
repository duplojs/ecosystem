import * as DCreateTemplates from "@scripts/templates";

describe("infrastructureCommandsTemplate", () => {
	it("renders the expected file and destination", () => {
		const result = DCreateTemplates.infrastructureCommandsTemplate();

		expect(result).toStrictEqual({
			path: "src/infrastructure/commands/index.ts",
			content: "export {};\n",
		});
	});
});
