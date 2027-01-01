import { spawnSync } from "node:child_process";
import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import * as DPath from "@duplojs/lang/path";
import * as DSFile from "@duplojs/server/file";
import * as DSPath from "@duplojs/server/path";

const integrationDirectory = DSPath.createAbsoluteOrThrow(import.meta.dirname);
const outputDirectory = DPath.resolveFrom(integrationDirectory, [DPath.declarePath("output")]);
const entrypoint = DPath.resolveFrom(outputDirectory, [DPath.declarePath("src/index.ts")]);

function runCreateCommand(options: readonly string[] = []) {
	return spawnSync("pnpm", ["exec", "create-duplojs", "output", ...options], {
		cwd: integrationDirectory,
		encoding: "utf8",
		timeout: 30_000,
	});
}

async function readOutput() {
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

async function runProjectCommand(command: "test:types" | "test:lint") {
	const files = await readOutput();
	const lintPaths = DCommon.pipe(
		files,
		DArray.filter(({ path }) => DPath.getExtensionName(path) === "ts"),
		DArray.map(({ path }) => path),
	);
	const args = command === "test:lint"
		? ["run", command, "--no-ignore", ...lintPaths]
		: ["run", command];

	return spawnSync("pnpm", args, {
		cwd: outputDirectory,
		encoding: "utf8",
		timeout: 30_000,
	});
}

describe("generated project", () => {
	beforeAll(async() => {
		await DCommon.asyncPipe(
			DSFile.remove(outputDirectory, { recursive: true }),
			DEither.unwrapByInformationOrThrow("file-system-remove"),
		);

		const result = runCreateCommand();

		expect(result.error).toBeUndefined();
		expect(result.status, result.stdout + result.stderr).toBe(0);
	}, 30_000);

	it("protects existing files unless --force is provided and preserves unrelated files", async() => {
		const userFile = DPath.resolveFrom(outputDirectory, [DPath.declarePath("existing.txt")]);
		const original = await DCommon.asyncPipe(
			DSFile.readTextFile(entrypoint),
			DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
		);

		try {
			await DCommon.asyncPipe(
				DSFile.writeTextFile(entrypoint, "// User content\n"),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);
			await DCommon.asyncPipe(
				DSFile.writeTextFile(userFile, "Keep this file\n"),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);

			const refused = runCreateCommand();
			const protectedContent = await DCommon.asyncPipe(
				DSFile.readTextFile(entrypoint),
				DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
			);

			expect(refused.error).toBeUndefined();
			expect(refused.status).toBe(1);
			expect(refused.stderr).toContain("is not empty");
			expect(refused.stderr).toContain("--force");
			expect(protectedContent).toBe("// User content\n");

			const forced = runCreateCommand(["--force"]);
			const generatedContent = await DCommon.asyncPipe(
				DSFile.readTextFile(entrypoint),
				DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
			);
			const preservedContent = await DCommon.asyncPipe(
				DSFile.readTextFile(userFile),
				DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
			);

			expect(forced.error).toBeUndefined();
			expect(forced.status, forced.stdout + forced.stderr).toBe(0);
			expect(generatedContent).toBe(original);
			expect(preservedContent).toBe("Keep this file\n");
		} finally {
			await DCommon.asyncPipe(
				DSFile.writeTextFile(entrypoint, original),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);
			await DCommon.asyncPipe(
				DSFile.remove(userFile),
				DEither.unwrapByInformationOrThrow("file-system-remove"),
			);
		}
	}, 30_000);

	it("matches the file list and each generated file snapshot", async() => {
		const files = await readOutput();
		const paths = DArray.map(files, ({ path }) => path);

		expect(paths).toMatchSnapshot("file paths");

		for (const { path, content } of files) {
			expect(content).toMatchSnapshot(path);
		}
	});

	it.each(["test:types", "test:lint"] as const)("passes the generated %s command", async(command) => {
		const result = await runProjectCommand(command);

		expect(result.error).toBeUndefined();
		expect(result.status, result.stdout + result.stderr).toBe(0);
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
			expect(result.status).toBe(1);
			expect(result.stdout + result.stderr).toContain(diagnostic);
		} finally {
			await DCommon.asyncPipe(
				DSFile.writeTextFile(entrypoint, original),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);
		}
	}, 30_000);
});
