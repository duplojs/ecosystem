import * as DCreateTemplates from "@scripts/templates";
import type * as DCreateRender from "@scripts/render";
import type * as DCommon from "@duplojs/lang/common";

describe("pnpmWorkspaceTemplate", () => {
	it("configures hoisted dependencies and allows the esbuild installation script", () => {
		const result = DCreateTemplates.pnpmWorkspaceTemplate();

		type _Check = DCommon.ExpectType<typeof result, DCreateRender.TemplateEntry, "strict">;

		expect(result).toStrictEqual({
			path: "pnpm-workspace.yaml",
			content: "nodeLinker: hoisted\nallowBuilds:\n  esbuild: true\n",
		});
	});
});
