import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import * as DPath from "@duplojs/lang/path";
import * as DSFile from "@duplojs/server/file";
import { entrypoint, outputDirectory, runOutputCommand, runProjectCommand } from "./helpers";

export function registerQualityChecks() {
	it("uses TypeScript 7 for type checking", () => {
		const result = runOutputCommand(["exec", "tsc", "--version"]);

		expect(result.error).toBeUndefined();
		expect(result.status, result.stdout + result.stderr).toBe(0);
		expect(result.stdout).toContain("Version 7.1.2");
	});

	it.each(["test:types", "test:lint"] as const)("passes the generated %s command", async(command) => {
		const result = await runProjectCommand(command);

		expect(result.error).toBeUndefined();
		expect(result.status, result.stdout + result.stderr).toBe(0);
	}, 30_000);

	it.each([
		{
			layer: "domain",
			project: "src/business/domains/tsconfig.json",
			source: "src/business/domains/overrideFixture.ts",
			downstream: "src/business/applications/overrideFixture.ts",
			module: "../domains/overrideFixture",
		},
		{
			layer: "application",
			project: "src/business/applications/tsconfig.json",
			source: "src/business/applications/overrideFixture.ts",
			downstream: "src/infrastructure/overrideFixture.ts",
			module: "../business/applications/overrideFixture",
		},
	] as const)("keeps downstream overrides out of the local $layer context", async({ project, source, downstream, module }) => {
		const sourcePath = DPath.resolveFrom(outputDirectory, [DPath.declarePath(source)]);
		const downstreamPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath(downstream)]);

		try {
			await DCommon.asyncPipe(
				DSFile.writeTextFile(sourcePath, `export interface Override {}
export type Layer = Override extends { layer: infer Value } ? Value : "local";
export const localLayer: Layer = "local";
`),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);
			await DCommon.asyncPipe(
				DSFile.writeTextFile(downstreamPath, `import "${module}";
declare module "${module}" {
interface Override { layer: "downstream"; }
}
`),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);

			const local = runOutputCommand(["exec", "tsc", "-p", project]);

			expect(local.error).toBeUndefined();
			expect(local.status, local.stdout + local.stderr).toBe(0);

			const global = await runProjectCommand("test:types");

			expect(global.error).toBeUndefined();
			expect(global.status).toBeGreaterThan(0);
			expect(global.stdout + global.stderr).toContain("TS2322");
		} finally {
			await DCommon.asyncPipe(
				DSFile.remove(sourcePath),
				DEither.unwrapByInformationOrThrow("file-system-remove"),
			);
			await DCommon.asyncPipe(
				DSFile.remove(downstreamPath),
				DEither.unwrapByInformationOrThrow("file-system-remove"),
			);
		}
	}, 30_000);

	it.each([
		"src/business/domains/types/index.ts",
		"src/business/applications/ports/index.ts",
		"src/business/applications/index.ts",
		"src/infrastructure/adapters/index.ts",
		"commitlint.config.ts",
		"oxlint.config.ts",
		"rolldown.sdk.config.ts",
	] as const)("detects a type error in the global check for %s", async(relativePath) => {
		const path = DPath.resolveFrom(outputDirectory, [DPath.declarePath(relativePath)]);
		const original = await DCommon.asyncPipe(
			DSFile.readTextFile(path),
			DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
		);

		try {
			await DCommon.asyncPipe(
				DSFile.appendTextFile(path, "\nexport const invalidValue: string = 42;\n"),
				DEither.unwrapByInformationOrThrow("file-system-append-text-file"),
			);
			const result = await runProjectCommand("test:types");

			expect(result.error).toBeUndefined();
			expect(result.status).toBeGreaterThan(0);
			expect(result.stdout + result.stderr).toContain("TS2322");
		} finally {
			await DCommon.asyncPipe(
				DSFile.writeTextFile(path, original),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);
		}
	}, 30_000);

	it.each([
		{
			command: "test:types",
			content: "export const integrationValue: string = 42;\n",
			diagnostic: "TS2322",
		},
		{
			command: "test:lint",
			content: "export function integrationValue() {\n  return true;\n}\n",
			diagnostic: "indent",
		},
	] as const)("detects an error with the generated $command command", async({ command, content, diagnostic }) => {
		const original = await DCommon.asyncPipe(
			DSFile.readTextFile(entrypoint),
			DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
		);

		try {
			await DCommon.asyncPipe(
				DSFile.writeTextFile(entrypoint, content),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);

			const result = await runProjectCommand(command);

			expect(result.error).toBeUndefined();
			expect(result.status).toBeGreaterThan(0);
			expect(result.stdout + result.stderr).toContain(diagnostic);
		} finally {
			await DCommon.asyncPipe(
				DSFile.writeTextFile(entrypoint, original),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);
		}
	}, 30_000);
}
