import * as DCreateTemplates from "@scripts/templates";

describe("envTemplate", () => {
	it("provides a development HTTP configuration", () => {
		const result = DCreateTemplates.envTemplate();

		expect(result).toStrictEqual({
			path: ".env",
			content: "HOST=localhost\nPORT=1506\nENVIRONMENT=DEV\n",
		});
	});
});
