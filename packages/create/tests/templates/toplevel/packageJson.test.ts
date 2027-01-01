import * as DCreateTemplates from "@scripts/templates";
import * as DCreateVersion from "@scripts/getVersion";
import type * as DCreateRender from "@scripts/render";
import type * as DCommon from "@duplojs/lang/common";
import * as DCreatePackageName from "@scripts/normalizePackageName";
import * as DEither from "@duplojs/lang/either";

describe("packageJsonTemplate", () => {
	it.each(["1.2.3", "2.0.0-beta.4"])("renders the exact ecosystem version %s", (version) => {
		const packageVersion = DEither.unwrapByInformationOrThrow(DCreateVersion.PackageVersion.parse(version), "parse-success");
		const projectName = DEither.unwrapByInformationOrThrow(DCreatePackageName.PackageName.parse("my-project"), "parse-success");
		const result = DCreateTemplates.packageJsonTemplate(projectName, packageVersion);

		type _CheckResult = DCommon.ExpectType<typeof result, DCreateRender.TemplateEntry, "strict">;
		type _CheckName = DCommon.ExpectType<Parameters<typeof DCreateTemplates.packageJsonTemplate>[0], DCreatePackageName.PackageName, "strict">;
		type _CheckVersion = DCommon.ExpectType<Parameters<typeof DCreateTemplates.packageJsonTemplate>[1], DCreateVersion.PackageVersion, "strict">;

		expect(result.path).toBe("package.json");
		expect(JSON.parse(result.content)).toStrictEqual({
			name: "my-project",
			private: true,
			type: "module",
			packageManager: "pnpm@12.3.4",
			devEngines: {
				packageManager: {
					name: "pnpm",
					onFail: "error",
				},
			},
			scripts: {
				prepare: "husky",
				start: "tsx src/infrastructure/http/main.ts",
				"build:sdk": "rolldown --config rolldown.sdk.config.ts",
				"test:types": "tsc -p tsconfig.config.json && tsc -p tsconfig.json",
				"test:lint": "duplojs-oxlint --quiet --config oxlint.config.ts",
			},
			dependencies: {
				"@duplojs/http": version,
				"@duplojs/lang": version,
				"@duplojs/server": version,
			},
			devDependencies: {
				"@duplojs/agents-kit": version,
				"@duplojs/code-config": version,
				"@duplojs/tools": version,
				"@types/node": "24.13.3",
				rolldown: "1.2.7",
				"rolldown-plugin-dts": "0.29.0-beta.2",
				tsx: "4.23.18",
				typescript: "7.1.2",
				husky: "9.1.7",
			},
		});
	});

	it("uses a validated normalized package name", () => {
		const packageVersion = DEither.unwrapByInformationOrThrow(DCreateVersion.PackageVersion.parse("1.0.0"), "parse-success");
		const projectName = DEither.unwrapByInformationOrThrow(DCreatePackageName.normalizePackageName("My Project"), "parse-success");
		const result = DCreateTemplates.packageJsonTemplate(projectName, packageVersion);

		expect(JSON.parse(result.content)).toMatchObject({ name: "my-project" });
	});
});
