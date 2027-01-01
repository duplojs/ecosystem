import { spawnSync } from "node:child_process";
import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import * as DPath from "@duplojs/lang/path";
import * as DSFile from "@duplojs/server/file";
import { entrypoint, outputDirectory, runCreateCommand, workspaceFile } from "./helpers";

export function registerGenerationChecks() {
	it("protects existing files unless --force is provided and preserves unrelated files", async() => {
		const userFile = DPath.resolveFrom(outputDirectory, [DPath.declarePath("existing.txt")]);
		const original = await DCommon.asyncPipe(
			DSFile.readTextFile(entrypoint),
			DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
		);

		const originalWorkspace = await DCommon.asyncPipe(
			DSFile.readTextFile(workspaceFile),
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
				DSFile.writeTextFile(workspaceFile, originalWorkspace),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);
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
}
