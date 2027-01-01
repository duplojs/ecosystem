import * as DCreateTemplates from "@scripts/templates";

describe("tsconfigApplicationTemplate", () => {
	it("exposes only the domain barrel from the application context", () => {
		const result = DCreateTemplates.tsconfigApplicationTemplate();

		expect(result.path).toBe("src/business/applications/tsconfig.json");
		expect(JSON.parse(result.content)).toStrictEqual({
			extends: "@duplojs/code-config/tsconfig/base.json",
			compilerOptions: {
				paths: {
					"@domains": ["../domains/index.ts"],
				},
			},
			include: ["**/*.ts"],
		});
	});
});
