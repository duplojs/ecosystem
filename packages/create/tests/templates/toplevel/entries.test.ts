import * as DCreateTemplates from "@scripts/templates";
import type * as DCreateRender from "@scripts/render";
import * as DArray from "@duplojs/lang/array";
import type * as DCommon from "@duplojs/lang/common";
import * as DCreateVersion from "@scripts/getVersion";
import * as DCreatePackageName from "@scripts/normalizePackageName";
import * as DEither from "@duplojs/lang/either";

describe("toplevelEntries", () => {
	it("declares the expected project files in order", () => {
		const result = DCreateTemplates.toplevelEntries({
			projectName: DEither.unwrapByInformationOrThrow(DCreatePackageName.PackageName.parse("my-project"), "parse-success"),
			packageVersion: DEither.unwrapByInformationOrThrow(DCreateVersion.PackageVersion.parse("1.2.3"), "parse-success"),
		});
		const paths = DArray.map(result, (entry) => entry.path);

		type _Check = DCommon.ExpectType<typeof result, readonly DCreateRender.TemplateEntry[], "strict">;

		expect(paths).toStrictEqual([
			"package.json",
			"pnpm-workspace.yaml",
			".env",
			"README.md",
			"tsconfig.config.json",
			"src/business/domains/tsconfig.json",
			"src/business/applications/tsconfig.json",
			"tsconfig.json",
			"rolldown.sdk.config.ts",
			".gitignore",
			"oxlint.config.ts",
			"commitlint.config.ts",
			".husky/commit-msg",
			".husky/pre-push",
		]);
	});
});
