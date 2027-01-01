import * as DCreateTemplates from "@scripts/templates";
import type * as DCreateRender from "@scripts/render";
import * as DArray from "@duplojs/lang/array";
import type * as DCommon from "@duplojs/lang/common";

describe("applicationsEntries", () => {
	it("declares the expected project files in order", () => {
		const result = DCreateTemplates.applicationsEntries();
		const paths = DArray.map(result, (entry) => entry.path);

		type _Check = DCommon.ExpectType<typeof result, readonly DCreateRender.TemplateEntry[], "strict">;

		expect(paths).toStrictEqual([
			"src/business/applications/ports/index.ts",
			"src/business/applications/useCases/index.ts",
			"src/business/applications/index.ts",
		]);
	});
});
