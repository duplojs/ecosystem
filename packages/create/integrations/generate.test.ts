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
const entrypoint = DPath.resolveFrom(outputDirectory, [DPath.declarePath("src/infrastructure/http/main.ts")]);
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

function checkConsumerTypes(path: string) {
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

function expandBusinessSnippet(body: readonly string[], tabStops: Readonly<Record<string, string>>) {
	return DString.replace(DString.join(body, "\n"), /\$(\d+)/g, ({ groups }) => tabStops[groups[0]!] ?? "");
}

async function runProjectCommand(command: "test:types" | "test:lint" | "build:sdk") {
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
  "@duplojs/http": "file:../../../http"
  "@duplojs/lang": "file:../../../lang"
  "@duplojs/server": "file:../../../server"
  "@duplojs/tools": "file:../../../tools"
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

		it("expands business snippets, checks layer aliases and executes the resolved use case", async() => {
			const snippetsPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath(".vscode/snippets.code-snippets")]);
			const content = await DCommon.asyncPipe(
				DSFile.readTextFile(snippetsPath),
				DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
			);
			const snippets = JSON.parse(content) as Record<string, { body: readonly string[] }>;
			const declarations = DString.join([
				expandBusinessSnippet(snippets["DuploJS entity NewType"]!.body, {
					1: "Name",
					2: "DDataStructure.string()",
				}),
				expandBusinessSnippet(snippets["DuploJS tagged object"]!.body, { 1: "AvailableState" }),
			], "\n\n");
			const entity = expandBusinessSnippet(
				snippets["DuploJS entity"]!.body,
				{
					0: DString.replace(declarations, /\n/g, "\n\t"),
					1: "User",
				},
			);
			const files = [
				{
					path: "src/business/domains/entities/snippetUser/index.ts",
					content: `${entity}\nexport * from "./facts/create";\n`,
				},
				{
					path: "src/business/domains/entities/snippetUser/facts/create.ts",
					content: `import { User } from "..";\n${expandBusinessSnippet(snippets["DuploJS fact"]!.body, {
						1: "CreateUser",
						2: "User",
					})}`,
				},
				{
					path: "src/business/domains/aggregates/snippetCreateUser.ts",
					content: `import { CreateUserFact } from "../entities";\n${expandBusinessSnippet(snippets["DuploJS aggregate"]!.body, {
						1: "createUser",
						2: "CreateUserFact",
						3: "user",
					})}`,
				},
				{
					path: "src/business/applications/useCases/snippetCreateUser.ts",
					content: `import { createUser } from "@domains";\nimport { UserRepositoryPort } from "../ports";\n${expandBusinessSnippet(snippets["DuploJS use case"]!.body, {
						1: "CreateUserUseCase",
						2: "createUser",
						3: "UserRepositoryPort",
						4: "userRepository",
						5: "user",
					})}`,
				},
				{
					path: "src/business/applications/ports/snippetUser.ts",
					content: `import * as DInvocation from "@duplojs/lang/invocation";
import { type User, type CreateUserFact } from "@domains";
// @ts-expect-error the domain alias only exposes its barrel
import type * as InternalEntity from "@domains/entities/snippetUser";

export interface UserRepositoryPort {
	save<GenericEntity extends User.Entity & CreateUserFact>(entity: GenericEntity): Promise<GenericEntity>;
}
export const UserRepositoryPort = DInvocation.createPort<UserRepositoryPort>();
`,
				},
				{
					path: "src/infrastructure/providers/snippetUser.ts",
					content: `import { type User, type CreateUserFact } from "@domains";

export const userRepositoryProvider = {
	async save<GenericEntity extends User.Entity & CreateUserFact>(entity: GenericEntity): Promise<GenericEntity> {
		return entity;
	},
};
`,
				},
				{
					path: "src/infrastructure/adapters/snippetUser.ts",
					content: `import { UserRepositoryPort } from "@applications";
import { userRepositoryProvider } from "@providers";

export const userRepository = UserRepositoryPort.createImplementation(userRepositoryProvider);
`,
				},
				{
					path: "src/infrastructure/business-snippets.test.ts",
					content: `import type * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import { User, type CreateUserFact } from "@domains";
import { useCases } from "@useCases";
// @ts-expect-error the application alias only exposes its barrel
import type * as InternalPort from "@applications/ports/snippetUser";
// @ts-expect-error the dedicated application use cases alias only exposes its barrel
import type * as InternalUseCase from "@applications/useCases/snippetCreateUser";
// @ts-expect-error the provider alias only exposes its barrel
import type * as InternalProvider from "@providers/snippetUser";
// @ts-expect-error the adapter alias only exposes its barrel
import type * as InternalAdapter from "@adapters/snippetUser";
// @ts-expect-error the infrastructure use cases alias only exposes its barrel
import type * as InternalResolvedUseCase from "@useCases/index";

const id = DEither.unwrapByInformationOrThrow(User.Id.map("550e8400-e29b-41d4-a716-446655440000"), "map-success");
const name: User.Name = DEither.unwrapByInformationOrThrow(User.Name.map("Ada"), "map-success");
const state: User.AvailableState = User.AvailableState.new({});
type _CheckTag = DCommon.ExpectType<typeof User.AvailableState.name, "UserAvailableState", "strict">;
// @ts-expect-error a raw string does not carry the NewType identity
const invalidName: User.Name = "Ada";
// @ts-expect-error the entity requires its validated Id
User.Entity.new({ id: "raw-id" });

const result = await useCases.createUserUseCase({ id });
type _CheckEntity = DCommon.ExpectType<typeof result, User.Entity & CreateUserFact, "strict">;
console.log(result.id);
`,
				},
			] as const;
			const barrels = await Promise.all([...DArray.map([
				{
					path: "src/business/domains/entities/index.ts",
					module: "./snippetUser",
				},
				{
					path: "src/business/domains/aggregates/index.ts",
					module: "./snippetCreateUser",
				},
				{
					path: "src/business/applications/ports/index.ts",
					module: "./snippetUser",
				},
				{
					path: "src/business/applications/useCases/index.ts",
					module: "./snippetCreateUser",
				},
				{
					path: "src/infrastructure/adapters/index.ts",
					module: "./snippetUser",
				},
				{
					path: "src/infrastructure/providers/index.ts",
					module: "./snippetUser",
				},
			] as const, async({ path, module }) => {
				const absolutePath = DPath.resolveFrom(outputDirectory, [DPath.declarePath(path)]);
				const original = await DCommon.asyncPipe(
					DSFile.readTextFile(absolutePath),
					DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
				);
				return {
					path: absolutePath,
					module,
					original,
				};
			})]);

			try {
				for (const file of files) {
					const path = DPath.resolveFrom(outputDirectory, [DPath.declarePath(file.path)]);
					const parent = DPath.getParentFolderPath(path)!;
					await DCommon.asyncPipe(DSFile.ensureDirectory(parent), DEither.unwrapByInformationOrThrow("file-system-ensure-directory"));
					await DCommon.asyncPipe(DSFile.writeTextFile(path, file.content), DEither.unwrapByInformationOrThrow("file-system-write-text-file"));
				}
				for (const barrel of barrels) {
					await DCommon.asyncPipe(
						DSFile.appendTextFile(barrel.path, `export * from "${barrel.module}";\n`),
						DEither.unwrapByInformationOrThrow("file-system-append-text-file"),
					);
				}

				const projectTypes = await runProjectCommand("test:types");
				const applicationTypes = runOutputCommand(["exec", "tsc", "-p", "src/business/applications/tsconfig.json"]);
				const execution = runOutputCommand(["exec", "tsx", "src/infrastructure/business-snippets.test.ts"]);

				expect(projectTypes.error).toBeUndefined();
				expect(projectTypes.status, projectTypes.stdout + projectTypes.stderr).toBe(0);
				expect(applicationTypes.error).toBeUndefined();
				expect(applicationTypes.status, applicationTypes.stdout + applicationTypes.stderr).toBe(0);
				expect(execution.error).toBeUndefined();
				expect(execution.status, execution.stdout + execution.stderr).toBe(0);
				expect(execution.stdout).toBe("550e8400-e29b-41d4-a716-446655440000\n");
			} finally {
				for (const barrel of barrels) {
					await DCommon.asyncPipe(DSFile.writeTextFile(barrel.path, barrel.original), DEither.unwrapByInformationOrThrow("file-system-write-text-file"));
				}
				for (const file of files) {
					const path = DPath.resolveFrom(outputDirectory, [DPath.declarePath(file.path)]);
					await DCommon.asyncPipe(DSFile.remove(path), DEither.unwrapByInformationOrThrow("file-system-remove"));
				}
				const entityDirectory = DPath.resolveFrom(outputDirectory, [DPath.declarePath("src/business/domains/entities/snippetUser")]);
				await DCommon.asyncPipe(DSFile.remove(entityDirectory, { recursive: true }), DEither.unwrapByInformationOrThrow("file-system-remove"));
			}
		}, 30_000);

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

		it.each(["test:types", "test:lint"] as const)("passes the generated %s command", async(command) => {
			const result = await runProjectCommand(command);

			expect(result.error).toBeUndefined();
			expect(result.status, result.stdout + result.stderr).toBe(0);
		}, 30_000);

		it("starts the HTTP entrypoint and serves the health route", () => {
			const result = runOutputCommand(["exec", "tsx", "--eval", `
void import("./src/infrastructure/http/main.ts").then(async() => {
	const response = await fetch("http://localhost:3000/health");
	console.log(JSON.stringify({
		status: response.status,
		information: response.headers.get("information"),
		body: await response.text(),
	}));
	process.exit(0);
});
`]);

			expect(result.error).toBeUndefined();
			expect(result.status, result.stdout + result.stderr).toBe(0);
			expect(JSON.parse(result.stdout)).toStrictEqual({
				status: 200,
				information: "health",
				body: "OK",
			});
		});

		it("generates usable HTTP contracts with the SDK configuration", async() => {
			const result = await runProjectCommand("build:sdk");

			expect(result.error).toBeUndefined();
			expect(result.status, result.stdout + result.stderr).toBe(0);

			const contractsPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath("dist/sdk/routes/routes.d.ts")]);
			const contracts = await DCommon.asyncPipe(
				DSFile.readTextFile(contractsPath),
				DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
			);

			expect(contracts).toContain("/health");
			expect(contracts).toContain("GET");
			expect(contracts).toContain("export type Routes =");
			expect(contracts).not.toContain("Routes = never");

			const consumerPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath("route-contract.test.ts")]);

			try {
				await DCommon.asyncPipe(
					DSFile.writeTextFile(consumerPath, `import { createHttpClient } from "@duplojs/http/client";
import type { Routes } from "./dist/sdk/routes/routes";

const client = createHttpClient<Routes>({ baseUrl: "http://localhost:3000" });
client.get("/health");
// @ts-expect-error only declared routes are available
client.get("/unknown");
`),
					DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
				);
				const consumer = checkConsumerTypes("route-contract.test.ts");

				expect(consumer.error).toBeUndefined();
				expect(consumer.status, consumer.stdout + consumer.stderr).toBe(0);
			} finally {
				await DCommon.asyncPipe(
					DSFile.remove(consumerPath),
					DEither.unwrapByInformationOrThrow("file-system-remove"),
				);
			}
		}, 60_000);

		it("exports selected backend values, utilities and types as client slices", async() => {
			const selectedPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath("src/business/domains/types/sdkFixture.ts")]);
			const unselectedPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath("src/business/domains/repositories/sdkFixture.ts")]);
			const consumerPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath("sdk-slices.test.ts")]);

			try {
				await DCommon.asyncPipe(
					DSFile.writeTextFile(selectedPath, `export const selectedValue = "shared";
export interface SharedValue { value: string; }
export function formatLabel(input: SharedValue) {
	return "shared:" + input.value;
}
`),
					DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
				);
				await DCommon.asyncPipe(
					DSFile.writeTextFile(unselectedPath, "export const serverOnlyValue = \"server-only\";\n"),
					DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
				);

				const build = await runProjectCommand("build:sdk");

				expect(build.error).toBeUndefined();
				expect(build.status, build.stdout + build.stderr).toBe(0);

				const runtime = runOutputCommand(["exec", "node", "--input-type=module", "--eval", `
import { Domains } from "./dist/sdk/slices/index.js";
console.log(JSON.stringify({
	value: Domains.selectedValue,
	label: Domains.formatLabel({ value: "client" }),
	serverOnly: "serverOnlyValue" in Domains,
}));
`]);

				expect(runtime.error).toBeUndefined();
				expect(runtime.status, runtime.stdout + runtime.stderr).toBe(0);
				expect(JSON.parse(runtime.stdout)).toStrictEqual({
					value: "shared",
					label: "shared:client",
					serverOnly: false,
				});

				await DCommon.asyncPipe(
					DSFile.writeTextFile(consumerPath, `import { Domains } from "./dist/sdk/slices/index.js";

const input: Domains.SharedValue = { value: "client" };
const label: string = Domains.formatLabel(input);
const value: "shared" = Domains.selectedValue;
// @ts-expect-error repository exports were not selected for clients
Domains.serverOnlyValue;
`),
					DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
				);
				const consumer = checkConsumerTypes("sdk-slices.test.ts");

				expect(consumer.error).toBeUndefined();
				expect(consumer.status, consumer.stdout + consumer.stderr).toBe(0);
			} finally {
				for (const path of [selectedPath, unselectedPath, consumerPath]) {
					await DCommon.asyncPipe(
						DSFile.remove(path),
						DEither.unwrapByInformationOrThrow("file-system-remove"),
					);
				}
			}
		}, 60_000);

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
	});
});
