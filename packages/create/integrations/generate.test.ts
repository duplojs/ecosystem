import { spawnSync } from "node:child_process";
import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import * as DGenerator from "@duplojs/lang/generator";
import * as DEither from "@duplojs/lang/either";
import * as DPath from "@duplojs/lang/path";
import * as DString from "@duplojs/lang/string";
import * as DSFile from "@duplojs/server/file";
import * as DSPath from "@duplojs/server/path";

const integrationDirectory = DSPath.createAbsoluteOrThrow(import.meta.dirname);
const outputDirectory = DPath.resolveFrom(integrationDirectory, [DPath.declarePath("output")]);
const entrypoint = DPath.resolveFrom(outputDirectory, [DPath.declarePath("src/index.ts")]);
const sourceDirectory = DPath.resolveFrom(outputDirectory, [DPath.declarePath("src")]);
const workspaceFile = DPath.resolveFrom(outputDirectory, [DPath.declarePath("pnpm-workspace.yaml")]);

function runCreateCommand(options: readonly string[], timeout = 30_000) {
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

function runOutputCommand(args: readonly string[], timeout = 30_000) {
	return spawnSync("pnpm", args, {
		cwd: outputDirectory,
		encoding: "utf8",
		timeout,
	});
}

async function runProjectCommand(command: "start" | "test:types" | "test:lint") {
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
			...lintPaths,
		]
		: ["run", command];

	return runOutputCommand(args);
}

describe("generated project", () => {
	beforeAll(async() => {
		await DCommon.asyncPipe(
			DSFile.remove(outputDirectory, { recursive: true }),
			DEither.unwrapByInformationOrThrow("file-system-remove"),
		);

		const result = runCreateCommand(["--skip-install"]);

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

			const refused = runCreateCommand(["--skip-install"]);
			const protectedContent = await DCommon.asyncPipe(
				DSFile.readTextFile(entrypoint),
				DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
			);

			expect(refused.error).toBeUndefined();
			expect(refused.status).toBe(1);
			expect(refused.stderr).toContain("is not empty");
			expect(refused.stderr).toContain("--force");
			expect(protectedContent).toBe("// User content\n");

			const forced = runCreateCommand(["--force", "--skip-install"]);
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

		DCommon.pipe(
			files,
			DGenerator.map(({ path, content }) => expect(content).toMatchSnapshot(path)),
			DGenerator.execute,
		);
	});

	it("rejects npm before running a project command", () => {
		const result = spawnSync("npm", ["run", "start", "--logs-max=0"], {
			cwd: outputDirectory,
			encoding: "utf8",
			timeout: 30_000,
		});

		expect(result.error).toBeUndefined();
		expect(result.status).toBeGreaterThan(0);
		expect(result.stdout + result.stderr).toContain("EBADDEVENGINES");
		expect(result.stdout + result.stderr).toContain("pnpm");
	});

	describe("initialized project", () => {
		beforeAll(async() => {
			const git = runOutputCommand([
				"exec",
				"git",
				"-c",
				"init.templateDir=",
				"init",
				"--quiet",
			]);

			expect(git.error).toBeUndefined();
			expect(git.status, git.stdout + git.stderr).toBe(0);

			await DCommon.asyncPipe(
				DSFile.appendTextFile(workspaceFile, `
overrides:
  "@duplojs/lang": "file:../../../lang"
  "@duplojs/server": "file:../../../server"
  "@duplojs/agents-kit": "file:../../../agents-kit"
  "@duplojs/code-config": "file:../../../code-config"
`),
				DEither.unwrapByInformationOrThrow("file-system-append-text-file"),
			);

			const result = runCreateCommand(["--only-install"], 120_000);

			expect(result.error, result.stdout + result.stderr).toBeUndefined();
			expect(result.status, result.stdout + result.stderr).toBe(0);
		}, 150_000);

		it("uses TypeScript 7 for type checking", () => {
			const result = runOutputCommand(["exec", "tsc", "--version"]);

			expect(result.error).toBeUndefined();
			expect(result.status, result.stdout + result.stderr).toBe(0);
			expect(result.stdout).toContain("Version 7.1.2");
		});

		it("installs Husky hooks through prepare", () => {
			const result = runOutputCommand([
				"exec",
				"git",
				"config",
				"--local",
				"--get",
				"core.hooksPath",
			]);

			expect(result.error).toBeUndefined();
			expect(result.status, result.stdout + result.stderr).toBe(0);
			expect(result.stdout).toBe(".husky/_\n");
		});

		it.each([
			{
				message: "feat(1): initialize project\n",
				expectedStatus: 0,
			},
			{
				message: "invalid commit message\n",
				expectedStatus: 1,
			},
		])("validates commit messages through the commit-msg hook: $message", async({ message, expectedStatus }) => {
			const messagePath = DPath.resolveFrom(outputDirectory, [DPath.declarePath(".git/COMMIT_EDITMSG")]);
			await DCommon.asyncPipe(
				DSFile.writeTextFile(messagePath, message),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);
			const result = runOutputCommand([
				"exec",
				"sh",
				".husky/_/commit-msg",
				messagePath,
			]);

			expect(result.error).toBeUndefined();
			expect(result.status, result.stdout + result.stderr).toBe(expectedStatus);
		});

		it("installs every distributed skill and writes the agent instructions", async() => {
			const distributedSkillsDirectory = DPath.resolveFrom(outputDirectory, [DPath.declarePath("node_modules/@duplojs/agents-kit/skills")]);
			const installedSkillsDirectory = DPath.resolveFrom(outputDirectory, [DPath.declarePath(".agents/skills")]);
			const instructionsPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath("AGENTS.md")]);
			const distributedSkills = await DCommon.asyncPipe(
				DSFile.readDirectory(distributedSkillsDirectory),
				DEither.unwrapByInformationOrThrow("file-system-read-directory"),
			);
			const expectedSkills = DCommon.pipe(
				distributedSkills,
				DArray.map((skill) => `duplojs-${skill}`),
				DArray.sort(DString.sortCompare),
			);
			const installedSkills = await DCommon.asyncPipe(
				DSFile.readDirectory(installedSkillsDirectory),
				DEither.unwrapByInformationOrThrow("file-system-read-directory"),
				DArray.sort(DString.sortCompare),
			);
			const instructions = await DCommon.asyncPipe(
				DSFile.readTextFile(instructionsPath),
				DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
			);

			expect(expectedSkills).not.toHaveLength(0);
			expect(installedSkills).toStrictEqual(expectedSkills);
			expect(instructions).toContain("@duplojs/agents-kit/docs/concepts.llms.md");
		});

		it.each(["start", "test:types", "test:lint"] as const)("passes the generated %s command", async(command) => {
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
				expect(result.status).toBeGreaterThan(0);
				expect(result.stdout + result.stderr).toContain(diagnostic);
			} finally {
				await DCommon.asyncPipe(
					DSFile.writeTextFile(entrypoint, original),
					DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
				);
			}
		}, 30_000);
	});
});
