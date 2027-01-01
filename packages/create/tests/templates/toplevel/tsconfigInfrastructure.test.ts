import * as DCreateTemplates from "@scripts/templates";

describe("tsconfigInfrastructureTemplate", () => {
	it("checks all sources through the infrastructure context", () => {
		const result = DCreateTemplates.tsconfigInfrastructureTemplate();

		expect(result.path).toBe("tsconfig.json");
		expect(JSON.parse(result.content)).toStrictEqual({
			extends: "@duplojs/code-config/tsconfig/base.json",
			compilerOptions: {
				types: ["node"],
			},
			include: ["src/**/*.ts"],
		});
	});
});
