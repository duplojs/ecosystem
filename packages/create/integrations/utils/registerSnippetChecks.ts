import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import * as DPath from "@duplojs/lang/path";
import * as DSFile from "@duplojs/server/file";
import * as DString from "@duplojs/lang/string";
import { expandBusinessSnippet, outputDirectory, runOutputCommand, runProjectCommand } from "./helpers";

export function registerSnippetChecks() {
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
}
