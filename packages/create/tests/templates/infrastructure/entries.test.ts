import * as DCreateTemplates from "@scripts/templates";
import type * as DCreateRender from "@scripts/render";
import * as DArray from "@duplojs/lang/array";
import type * as DCommon from "@duplojs/lang/common";

describe("infrastructureEntries", () => {
	it("declares the expected project files in order", () => {
		const result = DCreateTemplates.infrastructureEntries();
		const paths = DArray.map(result, (entry) => entry.path);

		type _Check = DCommon.ExpectType<typeof result, readonly DCreateRender.TemplateEntry[], "strict">;

		expect(paths).toStrictEqual([
			"src/infrastructure/adapters/index.ts",
			"src/infrastructure/commands/index.ts",
			"src/infrastructure/providers/index.ts",
			"src/infrastructure/providers/envs.ts",
			"src/infrastructure/useCases/index.ts",
			"src/infrastructure/http/routes/index.ts",
			"src/infrastructure/http/routes/health.ts",
			"src/infrastructure/http/checkers/index.ts",
			"src/infrastructure/http/main.ts",
		]);
	});
});
