import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import * as DPath from "@duplojs/lang/path";
import * as DSFile from "@duplojs/server/file";
import { outputDirectory, runOutputCommand } from "./helpers";

export function registerGitChecks() {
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
}
