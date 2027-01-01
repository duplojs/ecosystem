import { spawnSync } from "node:child_process";
import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import * as DPath from "@duplojs/lang/path";
import * as DString from "@duplojs/lang/string";
import * as DSFile from "@duplojs/server/file";
import * as DSPath from "@duplojs/server/path";

const integrationDirectory = DPath.resolveFrom(DSPath.createAbsoluteOrThrow(import.meta.dirname), [DPath.declarePath("..")]);
export const outputDirectory = DPath.resolveFrom(integrationDirectory, [DPath.declarePath("output")]);
export const entrypoint = DPath.resolveFrom(outputDirectory, [DPath.declarePath("src/infrastructure/http/main.ts")]);
const sourceDirectory = DPath.resolveFrom(outputDirectory, [DPath.declarePath("src")]);
export const workspaceFile = DPath.resolveFrom(outputDirectory, [DPath.declarePath("pnpm-workspace.yaml")]);

export function runCreateCommand(options: readonly string[], timeout = 30_000) {
	return spawnSync("pnpm", [
		"exec",
		"create-duplojs",
		"output",
		...options,
	], {
		cwd: integrationDirectory,
		encoding: "utf8",
		timeout,
	});
}

export async function readOutput() {
	const entries = await DCommon.asyncPipe(
		DSFile.walkDirectory(outputDirectory, { recursive: true }),
		DEither.unwrapByInformationOrThrow("file-system-walk-directory"),
	);
	const files = DArray.sort(
		DArray.filter([...entries], DSFile.isFileInterface),
		(first, second) => first.path < second.path ? -1 : 1,
	);

	return Promise.all(DArray.map(files, async({ path }) => ({
		path: DPath.computeRelative(outputDirectory, path),
		content: await DCommon.asyncPipe(
			DSFile.readTextFile(path),
			DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
		),
	})));
}

export function runOutputCommand(args: readonly string[], timeout = 30_000) {
	return spawnSync("pnpm", args, {
		cwd: outputDirectory,
		encoding: "utf8",
		timeout,
	});
}

export function checkConsumerTypes(path: string) {
	return runOutputCommand([
		"exec",
		"tsc",
		"--ignoreConfig",
		"--noEmit",
		"--strict",
		"--skipLibCheck",
		"--types",
		"node",
		"--target",
		"ESNext",
		"--module",
		"ESNext",
		"--moduleResolution",
		"Bundler",
		path,
	]);
}

export function expandBusinessSnippet(body: readonly string[], tabStops: Readonly<Record<string, string>>) {
	return DString.replace(DString.join(body, "\n"), /\$(\d+)/g, ({ groups }) => tabStops[groups[0]!] ?? "");
}

export async function runProjectCommand(command: "test:types" | "test:lint" | "build:sdk") {
	const files = await DCommon.asyncPipe(
		DSFile.readDirectory(sourceDirectory, {
			recursive: true,
			absolute: true,
		}),
		DEither.unwrapByInformationOrThrow("file-system-read-directory"),
	);
	const lintPaths = DCommon.pipe(
		files,
		DArray.filter((path) => DCommon.equal(DPath.getExtensionName(path), DPath.declareSegment("ts"))),
		DArray.map((path) => DPath.computeRelative(outputDirectory, path)),
	);
	const args = DCommon.equal(command, "test:lint")
		? [
			"run",
			command,
			"--no-ignore",
			"oxlint.config.ts",
			"commitlint.config.ts",
			"rolldown.sdk.config.ts",
			...lintPaths,
		]
		: ["run", command];

	return runOutputCommand(args);
}

