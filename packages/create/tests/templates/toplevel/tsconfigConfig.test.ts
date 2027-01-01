import * as DCreateTemplates from "@scripts/templates";

describe("tsconfigConfigTemplate", () => {
	it("checks Commitlint, Oxlint and Rolldown configurations", () => {
		const result = DCreateTemplates.tsconfigConfigTemplate();

		expect(result.path).toBe("tsconfig.config.json");
		expect(JSON.parse(result.content)).toStrictEqual({
			extends: "@duplojs/code-config/tsconfig/base.json",
			compilerOptions: {
				types: ["node"],
			},
			include: ["commitlint.config.ts", "oxlint.config.ts", "rolldown*.config.ts"],
		});
	});
});
