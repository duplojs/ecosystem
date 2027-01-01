import * as DCreateTemplates from "@scripts/templates";
import type * as DCreateRender from "@scripts/render";
import * as DArray from "@duplojs/lang/array";
import type * as DCommon from "@duplojs/lang/common";

describe("domainsEntries", () => {
	it("declares the expected project files in order", () => {
		const result = DCreateTemplates.domainsEntries();
		const paths = DArray.map(result, (entry) => entry.path);

		type _Check = DCommon.ExpectType<typeof result, readonly DCreateRender.TemplateEntry[], "strict">;

		expect(paths).toStrictEqual([
			"src/business/domains/aggregates/index.ts",
			"src/business/domains/entities/index.ts",
			"src/business/domains/refinements/index.ts",
			"src/business/domains/repositories/index.ts",
			"src/business/domains/types/index.ts",
			"src/business/domains/index.ts",
		]);
	});
});
