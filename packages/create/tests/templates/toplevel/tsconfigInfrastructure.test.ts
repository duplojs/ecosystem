import * as DCreateTemplates from "@scripts/templates";

describe("tsconfigInfrastructureTemplate", () => {
	it("exposes only the business and infrastructure barrels through exact aliases", () => {
		const result = DCreateTemplates.tsconfigInfrastructureTemplate();

		expect(result.path).toBe("tsconfig.json");
		expect(JSON.parse(result.content)).toStrictEqual({
			extends: "@duplojs/code-config/tsconfig/base.json",
			compilerOptions: {
				types: ["node"],
				paths: {
					"@domains": ["./src/business/domains/index.ts"],
					"@applications": ["./src/business/applications/index.ts"],
					"@applications/useCases": ["./src/business/applications/useCases/index.ts"],
					"@providers": ["./src/infrastructure/providers/index.ts"],
					"@useCases": ["./src/infrastructure/useCases/index.ts"],
					"@adapters": ["./src/infrastructure/adapters/index.ts"],
				},
			},
			include: ["src/**/*.ts"],
		});
	});
});
