import * as DCreateTemplates from "@scripts/templates";

describe("tsconfigDomainTemplate", () => {
	it("checks domain sources in a local context", () => {
		const result = DCreateTemplates.tsconfigDomainTemplate();

		expect(result.path).toBe("src/business/domains/tsconfig.json");
		expect(JSON.parse(result.content)).toStrictEqual({
			extends: "@duplojs/code-config/tsconfig/base.json",
			include: ["**/*.ts"],
		});
	});
});
