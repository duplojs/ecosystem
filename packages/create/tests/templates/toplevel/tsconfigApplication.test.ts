import * as DCreateTemplates from "@scripts/templates";

describe("tsconfigApplicationTemplate", () => {
	it("checks application sources in a local context", () => {
		const result = DCreateTemplates.tsconfigApplicationTemplate();

		expect(result.path).toBe("src/business/applications/tsconfig.json");
		expect(JSON.parse(result.content)).toStrictEqual({
			extends: "@duplojs/code-config/tsconfig/base.json",
			include: ["**/*.ts"],
		});
	});
});
