import * as DCreateTemplates from "@scripts/templates";
import type * as DCreateRender from "@scripts/render";
import * as DArray from "@duplojs/lang/array";
import type * as DCommon from "@duplojs/lang/common";

describe("vscodeEntries", () => {
	it("includes the extension recommendations, settings and workspace snippets", () => {
		const result = DCreateTemplates.vscodeEntries();
		const paths = DArray.map(result, (entry) => entry.path);

		type _Check = DCommon.ExpectType<typeof result, readonly DCreateRender.TemplateEntry[], "strict">;

		expect(paths).toStrictEqual([
			".vscode/extensions.json",
			".vscode/settings.json",
			".vscode/snippets.code-snippets",
		]);
	});
});
