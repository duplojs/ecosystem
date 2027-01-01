import * as ChildProcess from "node:child_process";
import * as DPath from "@duplojs/lang/path";
import * as DEither from "@duplojs/lang/either";
import * as DSFile from "@duplojs/server/file";
import * as Server from "@duplojs/server";

vi.mock("node:child_process", () => ({ execSync: vi.fn() }));

describe("CLI entrypoint", () => {
	let server = Server;
	const exitProcess = vi.fn();
	const makeDirectory = vi.fn(() => Promise.resolve(DEither.right("file-system-make-directory")));
	const ensureDirectory = vi.fn(() => Promise.resolve(DEither.right("file-system-ensure-directory")));
	const writeTextFile = vi.fn(() => Promise.resolve(DEither.right("file-system-write-text-file")));
	const readJsonFile = vi.fn(() => Promise.resolve(DEither.right("file-system-read-json-file", { version: "1.2.3" })));
	const readDirectory = vi.fn(() => Promise.resolve(DEither.right("file-system-read-directory", [])));

	beforeEach(async() => {
		vi.resetModules();
		vi.clearAllMocks();
		vi.mocked(ChildProcess.execSync).mockReset();
		server = await import("@duplojs/server");
		server.setEnvironment("TEST");
		server.TESTImplementation.set("exitProcess", exitProcess);
		server.TESTImplementation.set("getProcessArguments", () => ["my-project"]);
		server.TESTImplementation.set("getCurrentWorkDirectory", () => DEither.success(DPath.declareAbsolutePath("/workspace")));
		server.TESTImplementation.set("makeDirectory", makeDirectory);
		server.TESTImplementation.set("ensureDirectory", ensureDirectory);
		server.TESTImplementation.set("writeTextFile", writeTextFile);
		server.TESTImplementation.set("readJsonFile", readJsonFile);
		server.TESTImplementation.set("readDirectory", readDirectory);
	});

	afterEach(() => {
		vi.restoreAllMocks();
		server.TESTImplementation.clear();
		server.setEnvironment("NODE");
	});

	it.each([
		{
			args: [],
			directory: "/workspace/duplojs-project",
			name: "duplojs-project",
		},
		{
			args: ["."],
			directory: "/workspace",
			name: "workspace",
		},
		{
			args: ["my-project"],
			directory: "/workspace/my-project",
			name: "my-project",
		},
		{
			args: ["./projects/my-project"],
			directory: "/workspace/projects/my-project",
			name: "my-project",
		},
		{
			args: ["/tmp/other-project"],
			directory: "/tmp/other-project",
			name: "other-project",
		},
		{
			args: ["../sibling-project"],
			directory: "/sibling-project",
			name: "sibling-project",
		},
		{
			args: ["My Project"],
			directory: "/workspace/My Project",
			name: "my-project",
		},
		{
			args: ["__My..PROJECT__"],
			directory: "/workspace/__My..PROJECT__",
			name: "my-project",
		},
	])("generates the project at the destination selected by $args", async({ args, directory, name }) => {
		server.TESTImplementation.set("getProcessArguments", () => args);

		await import("@scripts/bin");

		expect(makeDirectory).toHaveBeenCalledExactlyOnceWith(directory, { recursive: true });
		expect(readDirectory).toHaveBeenCalledExactlyOnceWith(directory);
		expect(writeTextFile).toHaveBeenCalledTimes(33);
		expect(writeTextFile).toHaveBeenCalledWith(`${directory}/.vscode/extensions.json`, expect.stringContaining("oxc.oxc-vscode"));
		expect(writeTextFile).toHaveBeenCalledWith(`${directory}/.vscode/settings.json`, expect.stringContaining("oxlint.config.ts"));
		expect(writeTextFile).toHaveBeenCalledWith(`${directory}/.vscode/snippets.code-snippets`, expect.stringContaining("dentity"));
		expect(writeTextFile).toHaveBeenCalledWith(`${directory}/pnpm-workspace.yaml`, "nodeLinker: hoisted\nallowBuilds:\n  esbuild: true\n");
		expect(writeTextFile).toHaveBeenCalledWith(`${directory}/src/infrastructure/http/main.ts`, expect.stringContaining("const server = await createHttpServer(hub,"));
		expect(writeTextFile).toHaveBeenCalledWith(`${directory}/src/business/domains/entities/index.ts`, "export {};\n");
		expect(writeTextFile).toHaveBeenCalledWith(`${directory}/package.json`, expect.stringContaining(`"name": "${name}"`));
		expect(writeTextFile).toHaveBeenCalledWith(`${directory}/package.json`, expect.stringContaining("\"@duplojs/lang\": \"1.2.3\""));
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
		expect(writeTextFile).toHaveBeenCalledBefore(vi.mocked(ChildProcess.execSync));
		expect(exitProcess).not.toHaveBeenCalled();
	});

	it.each(["\0", "--unknown"])("rejects invalid destination %j", async(destination) => {
		server.TESTImplementation.set("getProcessArguments", () => [destination]);
		const error = vi.spyOn(console, "error").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(exitProcess).toHaveBeenCalledExactlyOnceWith(1);
		expect(error).toHaveBeenCalled();
		expect(makeDirectory).not.toHaveBeenCalled();
		expect(writeTextFile).not.toHaveBeenCalled();
	});

	it("stops when the working directory is unavailable", async() => {
		const failure = DEither.left("get-current-work-directory-error", new Error("unavailable"));
		server.TESTImplementation.set("getCurrentWorkDirectory", () => failure);
		const error = vi.spyOn(console, "error").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(error).toHaveBeenCalledExactlyOnceWith(failure);
		expect(exitProcess).toHaveBeenCalledExactlyOnceWith(1);
		expect(readJsonFile).not.toHaveBeenCalled();
		expect(makeDirectory).not.toHaveBeenCalled();
	});

	it("stops when the destination has no project name", async() => {
		server.TESTImplementation.set("getProcessArguments", () => ["/"]);
		const error = vi.spyOn(console, "error").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(error).toHaveBeenCalledOnce();
		expect(exitProcess).toHaveBeenCalledExactlyOnceWith(1);
		expect(readJsonFile).not.toHaveBeenCalled();
		expect(makeDirectory).not.toHaveBeenCalled();
	});

	it("stops when the package version cannot be read", async() => {
		const failure = DEither.left("file-system-read-json-file-error", new DSFile.ReadJsonFileError(new Error("unreadable")));
		server.TESTImplementation.set("readJsonFile", () => Promise.resolve(failure));
		const error = vi.spyOn(console, "error").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(error).toHaveBeenCalledExactlyOnceWith(failure);
		expect(exitProcess).toHaveBeenCalledExactlyOnceWith(1);
		expect(makeDirectory).not.toHaveBeenCalled();
		expect(writeTextFile).not.toHaveBeenCalled();
	});

	it.each(["!!!", "---", "..."])("stops when directory %s produces an empty package name", async(directory) => {
		server.TESTImplementation.set("getProcessArguments", () => [directory]);
		const error = vi.spyOn(console, "error").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(error).toHaveBeenCalledOnce();
		expect(exitProcess).toHaveBeenCalledExactlyOnceWith(1);
		expect(readJsonFile).not.toHaveBeenCalled();
		expect(makeDirectory).not.toHaveBeenCalled();
		expect(writeTextFile).not.toHaveBeenCalled();
	});

	it("reports a destination creation failure before rendering files", async() => {
		const failure = DEither.left("file-system-make-directory-error", new DSFile.MakeDirectoryError(new Error("creation failed")));
		server.TESTImplementation.set("makeDirectory", () => Promise.resolve(failure));
		const error = vi.spyOn(console, "error").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(error).toHaveBeenCalledExactlyOnceWith(failure);
		expect(exitProcess).toHaveBeenCalledExactlyOnceWith(1);
		expect(ensureDirectory).not.toHaveBeenCalled();
		expect(readDirectory).not.toHaveBeenCalled();
		expect(writeTextFile).not.toHaveBeenCalled();
	});

	it.each(["existing.txt", ".gitignore"])("refuses a directory containing %s without writing any files", async(file) => {
		const inspection = vi.fn().mockResolvedValue(DEither.right("file-system-read-directory", [DPath.createSegmentOrThrow(file)]));
		server.TESTImplementation.set("readDirectory", inspection);
		const error = vi.spyOn(console, "error").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(inspection).toHaveBeenCalledExactlyOnceWith("/workspace/my-project");
		expect(error).toHaveBeenCalledExactlyOnceWith("Directory \"/workspace/my-project\" is not empty. Use --force to write into it.");
		expect(exitProcess).toHaveBeenCalledExactlyOnceWith(1);
		expect(ensureDirectory).not.toHaveBeenCalled();
		expect(writeTextFile).not.toHaveBeenCalled();
	});

	it("reports a directory inspection error without writing any files", async() => {
		const failure = DEither.left("file-system-read-directory-error", new DSFile.ReadDirectoryError(new Error("unreadable")));
		server.TESTImplementation.set("readDirectory", () => Promise.resolve(failure));
		const error = vi.spyOn(console, "error").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(error).toHaveBeenCalledExactlyOnceWith(failure);
		expect(exitProcess).toHaveBeenCalledExactlyOnceWith(1);
		expect(ensureDirectory).not.toHaveBeenCalled();
		expect(writeTextFile).not.toHaveBeenCalled();
	});

	it.each([
		{ args: ["my-project", "--force"] },
		{ args: ["--force", "my-project"] },
	])("generates with --force supplied as $args", async({ args }) => {
		server.TESTImplementation.set("getProcessArguments", () => args);
		const error = vi.spyOn(console, "error").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(makeDirectory).toHaveBeenCalledExactlyOnceWith("/workspace/my-project", { recursive: true });
		expect(readDirectory).not.toHaveBeenCalled();
		expect(writeTextFile).toHaveBeenCalledTimes(33);
		expect(exitProcess).not.toHaveBeenCalled();
		expect(error).not.toHaveBeenCalled();
	});

	it("reports a rendering failure and stops writing", async() => {
		const failure = DEither.left("file-system-write-text-file-error", new DSFile.WriteTextFileError(new Error("write failed")));
		const failingWrite = vi.fn(() => Promise.resolve(failure));
		server.TESTImplementation.set("writeTextFile", failingWrite);
		const error = vi.spyOn(console, "error").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(error).toHaveBeenCalledExactlyOnceWith(failure);
		expect(exitProcess).toHaveBeenCalledExactlyOnceWith(1);
		expect(failingWrite).toHaveBeenCalledOnce();
		expect(ChildProcess.execSync).not.toHaveBeenCalled();
	});

	it("generates all files without initializing when --skip-install is supplied", async() => {
		server.TESTImplementation.set("getProcessArguments", () => ["my-project", "--skip-install"]);

		await import("@scripts/bin");

		expect(writeTextFile).toHaveBeenCalledTimes(33);
		expect(ChildProcess.execSync).not.toHaveBeenCalled();
		expect(exitProcess).not.toHaveBeenCalled();
	});

	it.each([
		{
			args: ["my-project", "--only-install"],
			directory: "/workspace/my-project",
		},
		{
			args: ["--only-install"],
			directory: "/workspace/duplojs-project",
		},
		{
			args: [".", "--only-install"],
			directory: "/workspace",
		},
		{
			args: ["!!!", "--only-install", "--force"],
			directory: "/workspace/!!!",
		},
	])("initializes $directory without generating or inspecting files", async({ args, directory }) => {
		server.TESTImplementation.set("getProcessArguments", () => args);

		await import("@scripts/bin");

		expect(readJsonFile).not.toHaveBeenCalled();
		expect(makeDirectory).not.toHaveBeenCalled();
		expect(readDirectory).not.toHaveBeenCalled();
		expect(ensureDirectory).not.toHaveBeenCalled();
		expect(writeTextFile).not.toHaveBeenCalled();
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
		expect(exitProcess).not.toHaveBeenCalled();
	});

	it("rejects --skip-install combined with --only-install before doing any work", async() => {
		server.TESTImplementation.set("getProcessArguments", () => ["my-project", "--skip-install", "--only-install"]);
		const error = vi.spyOn(console, "error").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(error).toHaveBeenCalledExactlyOnceWith("Options --skip-install and --only-install cannot be used together.");
		expect(exitProcess).toHaveBeenCalledExactlyOnceWith(1);
		expect(makeDirectory).not.toHaveBeenCalled();
		expect(writeTextFile).not.toHaveBeenCalled();
		expect(ChildProcess.execSync).not.toHaveBeenCalled();
	});

	it("reports an initialization failure in --only-install mode without writing files", async() => {
		server.TESTImplementation.set("getProcessArguments", () => ["my-project", "--only-install"]);
		const cause = new Error("pnpm install failed");
		vi.mocked(ChildProcess.execSync).mockImplementationOnce(() => {
			throw cause;
		});
		const error = vi.spyOn(console, "error").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(error).toHaveBeenCalledExactlyOnceWith(DEither.left("project-initialization-error", {
			command: "pnpm install",
			cause,
		}));
		expect(exitProcess).toHaveBeenCalledExactlyOnceWith(1);
		expect(writeTextFile).not.toHaveBeenCalled();
		expect(ChildProcess.execSync).toHaveBeenCalledOnce();
	});

	it("reports an initialization failure after rendering the project", async() => {
		const cause = new Error("pnpm install failed");
		vi.mocked(ChildProcess.execSync).mockImplementationOnce(() => {
			throw cause;
		});
		const error = vi.spyOn(console, "error").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(writeTextFile).toHaveBeenCalledTimes(33);
		expect(error).toHaveBeenCalledExactlyOnceWith(DEither.left("project-initialization-error", {
			command: "pnpm install",
			cause,
		}));
		expect(exitProcess).toHaveBeenCalledExactlyOnceWith(1);
		expect(ChildProcess.execSync).toHaveBeenCalledOnce();
	});

	it("prints help without generating a project", async() => {
		server.TESTImplementation.set("getProcessArguments", () => ["--help"]);
		const log = vi.spyOn(console, "log").mockImplementation(() => {});

		await import("@scripts/bin");

		expect(log).toHaveBeenCalled();
		expect(log).toHaveBeenCalledWith(expect.stringContaining("force"));
		expect(log).toHaveBeenCalledWith(expect.stringContaining("skip-install"));
		expect(log).toHaveBeenCalledWith(expect.stringContaining("only-install"));
		expect(readJsonFile).not.toHaveBeenCalled();
		expect(makeDirectory).not.toHaveBeenCalled();
		expect(writeTextFile).not.toHaveBeenCalled();
		expect(exitProcess).not.toHaveBeenCalled();
	});
});
