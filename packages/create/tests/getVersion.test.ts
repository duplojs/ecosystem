import * as NodeModule from "node:module";
import { fileURLToPath } from "node:url";
import * as DCreateVersion from "@scripts/getVersion";
import type * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import * as DSFile from "@duplojs/server/file";
import * as DSPath from "@duplojs/server/path";
import { setEnvironment, TESTImplementation } from "@duplojs/server";

vi.mock("node:module", async(importOriginal) => {
	const original = await importOriginal<typeof NodeModule>();

	return {
		...original,
		createRequire: vi.fn(original.createRequire),
	};
});

describe("getVersion", () => {
	const readJsonFile = vi.fn();

	beforeEach(() => {
		vi.clearAllMocks();
		setEnvironment("TEST");
		TESTImplementation.set("readJsonFile", readJsonFile);
	});

	afterEach(() => {
		TESTImplementation.clear();
		setEnvironment("NODE");
	});

	it("reads the installed package metadata on every call", async() => {
		readJsonFile
			.mockResolvedValueOnce(DEither.right("file-system-read-json-file", { version: "1.2.3" }))
			.mockResolvedValueOnce(DEither.right("file-system-read-json-file", { version: "2.0.0-beta.4" }));

		const first = DEither.unwrapByInformationOrThrow(await DCreateVersion.getVersion(), "success");
		const second = DEither.unwrapByInformationOrThrow(await DCreateVersion.getVersion(), "success");
		const metadataPath = DSPath.createAbsoluteOrThrow(fileURLToPath(import.meta.resolve("@duplojs/create/package.json")));

		type _Check = DCommon.ExpectType<typeof first, DCreateVersion.PackageVersion, "strict">;

		expect(first).toBe("1.2.3");
		expect(second).toBe("2.0.0-beta.4");
		expect(readJsonFile).toHaveBeenCalledTimes(2);
		expect(readJsonFile).toHaveBeenNthCalledWith(1, metadataPath);
		expect(readJsonFile).toHaveBeenNthCalledWith(2, metadataPath);
	});

	it("preserves an unreadable metadata error and its cause", async() => {
		const cause = new Error("unreadable");
		const failure = DEither.left("file-system-read-json-file-error", new DSFile.ReadJsonFileError(cause));
		readJsonFile.mockResolvedValueOnce(failure);

		const result = await DCreateVersion.getVersion();
		const error = DEither.unwrapByInformationOrThrow(result, "file-system-read-json-file-error");

		expect(result).toBe(failure);
		expect(error.cause).toBe(cause);
	});

	it.each([
		{},
		{ version: 123 },
		{ version: "invalid" },
		{ version: "1.2" },
		{ version: "1.2.3-beta" },
	])("rejects invalid metadata %j", async(metadata) => {
		readJsonFile.mockResolvedValueOnce(DEither.right("file-system-read-json-file", metadata));

		const result = await DCreateVersion.getVersion();
		const error = DEither.unwrapByInformationOrThrow(result, "parse-error");

		expect(error).toBeDefined();
	});

	it("preserves a package resolution error without reading a file", async() => {
		const cause = new Error("package unavailable");
		vi.mocked(NodeModule.createRequire).mockImplementationOnce(() => {
			throw cause;
		});

		const result = await DCreateVersion.getVersion();
		const error = DEither.unwrapByInformationOrThrow(result, "safe-callback-error");

		expect(error).toBe(cause);
		expect(readJsonFile).not.toHaveBeenCalled();
	});
});
