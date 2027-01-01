import * as ChildProcess from "node:child_process";
import * as DPath from "@duplojs/lang/path";
import * as DEither from "@duplojs/lang/either";
import { initializeProject } from "@scripts/initializeProject";

vi.mock("node:child_process", () => ({ execSync: vi.fn() }));

describe("initializeProject", () => {
	const directory = DPath.declareAbsolutePath("/workspace/My Project");

	beforeEach(() => {
		vi.mocked(ChildProcess.execSync).mockReset();
	});

	it("installs dependencies, all skills and agent instructions in order", () => {
		const result = initializeProject(directory);

		DEither.unwrapByInformationOrThrow(result, "ok");
		expect(ChildProcess.execSync).toHaveBeenCalledTimes(3);
		expect(ChildProcess.execSync).toHaveBeenNthCalledWith(1, "pnpm install", {
			cwd: directory,
			stdio: "inherit",
		});
		expect(ChildProcess.execSync).toHaveBeenNthCalledWith(2, "pnpm exec duplojs-agents-kit skills install", {
			cwd: directory,
			stdio: "inherit",
		});
		expect(ChildProcess.execSync).toHaveBeenNthCalledWith(3, "pnpm exec duplojs-agents-kit setup", {
			cwd: directory,
			stdio: "inherit",
		});
	});

	it.each([
		{
			command: "pnpm install",
			completed: 0,
		},
		{
			command: "pnpm exec duplojs-agents-kit skills install",
			completed: 1,
		},
		{
			command: "pnpm exec duplojs-agents-kit setup",
			completed: 2,
		},
	])("stops and preserves the cause when $command fails", ({ command, completed }) => {
		const cause = new Error("command failed");
		vi.mocked(ChildProcess.execSync).mockImplementation((currentCommand) => {
			if (currentCommand === command) {
				throw cause;
			}
			return Buffer.from("");
		});

		const result = initializeProject(directory);
		const error = DEither.unwrapByInformationOrThrow(result, "project-initialization-error");

		expect(error).toStrictEqual({
			command,
			cause,
		});
		expect(ChildProcess.execSync).toHaveBeenCalledTimes(completed + 1);
	});
});
