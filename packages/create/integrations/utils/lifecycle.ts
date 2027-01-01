import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import * as DGenerator from "@duplojs/lang/generator";
import * as DEither from "@duplojs/lang/either";
import * as DSFile from "@duplojs/server/file";
import { outputDirectory, readOutput, runCreateCommand, runOutputCommand, workspaceFile } from "./helpers";

export async function cleanAndGenerate() {
	await DCommon.asyncPipe(
		DSFile.remove(outputDirectory, { recursive: true }),
		DEither.unwrapByInformationOrThrow("file-system-remove"),
	);

	const result = runCreateCommand(["--skip-install"]);

	expect(result.error).toBeUndefined();
	expect(result.status, result.stdout + result.stderr).toBe(0);
}

export async function snapshotGeneratedFiles() {
	const files = await readOutput();
	const paths = DArray.map(files, ({ path }) => path);

	expect(paths).toMatchSnapshot("file paths");

	DCommon.pipe(
		files,
		DGenerator.map(({ path, content }) => expect(content).toMatchSnapshot(path)),
		DGenerator.execute,
	);
}

export async function installGeneratedProject() {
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
}
