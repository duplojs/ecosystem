import * as DCreateTemplates from "@scripts/templates";

describe("tsconfigTemplate", () => {
	it("configures the project sources and tool configurations", () => {
		const result = DCreateTemplates.tsconfigTemplate();

		expect(result.path).toBe("tsconfig.json");
		expect(JSON.parse(result.content)).toStrictEqual({
			extends: "@duplojs/code-config/tsconfig/base.json",
			include: ["src/**/*.ts", "oxlint.config.ts", "commitlint.config.ts"],
		});
	});
});
