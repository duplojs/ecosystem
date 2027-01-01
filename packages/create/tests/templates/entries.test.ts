import * as DCreateTemplates from "@scripts/templates";
import type * as DCreateRender from "@scripts/render";
import * as DArray from "@duplojs/lang/array";
import type * as DCommon from "@duplojs/lang/common";
import * as DCreateVersion from "@scripts/getVersion";
import * as DCreatePackageName from "@scripts/normalizePackageName";
import * as DEither from "@duplojs/lang/either";

describe("templateEntries", () => {
	it("declares the expected project files in order", () => {
		const result = DCreateTemplates.templateEntries({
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
			".vscode/extensions.json",
			".vscode/settings.json",
			".vscode/snippets.code-snippets",
			"src/business/domains/aggregates/index.ts",
			"src/business/domains/entities/index.ts",
			"src/business/domains/refinements/index.ts",
			"src/business/domains/repositories/index.ts",
			"src/business/domains/types/index.ts",
			"src/business/domains/index.ts",
			"src/business/applications/ports/index.ts",
			"src/business/applications/useCases/index.ts",
			"src/business/applications/index.ts",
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
