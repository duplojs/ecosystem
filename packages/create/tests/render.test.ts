import * as DCreateRender from "@scripts/render";
import type * as DCommon from "@duplojs/lang/common";
import * as DPath from "@duplojs/lang/path";
import * as DEither from "@duplojs/lang/either";
import * as DSFile from "@duplojs/server/file";
import { setEnvironment, TESTImplementation } from "@duplojs/server";

describe("render", () => {
	const directory = DPath.declareAbsolutePath("/project");
	const entry: DCreateRender.TemplateEntry = {
		path: DPath.declarePath("deep/custom/main.txt"),
		content: "custom content",
	};
	const ensureDirectory = vi.fn(() => Promise.resolve(DEither.right("file-system-ensure-directory")));
	const writeTextFile = vi.fn(() => Promise.resolve(DEither.right("file-system-write-text-file")));

	beforeEach(() => {
		vi.clearAllMocks();
		setEnvironment("TEST");
		TESTImplementation.set("ensureDirectory", ensureDirectory);
		TESTImplementation.set("writeTextFile", writeTextFile);
	});

	afterEach(() => {
		TESTImplementation.clear();
		setEnvironment("NODE");
	});

	describe("renderTemplateEntry", () => {
		it("creates the parent directory before writing the rendered content", async() => {
			const result = await DCreateRender.renderTemplateEntry(directory, entry);
			const value = DEither.unwrapByInformationOrThrow(result, "file-system-write-text-file");

			type _Check = DCommon.ExpectType<typeof value, void, "strict">;

			expect(value).toBeUndefined();
			expect(ensureDirectory).toHaveBeenCalledExactlyOnceWith("/project/deep/custom");
			expect(writeTextFile).toHaveBeenCalledExactlyOnceWith("/project/deep/custom/main.txt", "custom content");
			expect(ensureDirectory).toHaveBeenCalledBefore(writeTextFile);
		});

		it("uses the project directory when the destination has no parent", async() => {
			const root = DPath.declareAbsolutePath("/");
			const result = await DCreateRender.renderTemplateEntry(root, {
				path: DPath.declarePath("."),
				content: "content",
			});

			DEither.unwrapByInformationOrThrow(result, "file-system-write-text-file");
			expect(ensureDirectory).toHaveBeenCalledExactlyOnceWith(root);
			expect(writeTextFile).toHaveBeenCalledExactlyOnceWith(root, "content");
		});

		it("preserves a parent directory error and skips writing", async() => {
			const cause = new Error("parent failed");
			const failure = DEither.left("file-system-ensure-directory-error", new DSFile.EnsureDirectoryError(cause));
			TESTImplementation.set("ensureDirectory", () => Promise.resolve(failure));

			const result = await DCreateRender.renderTemplateEntry(directory, entry);
			const error = DEither.unwrapByInformationOrThrow(result, "file-system-ensure-directory-error");

			expect(result).toBe(failure);
			expect(error.cause).toBe(cause);
			expect(writeTextFile).not.toHaveBeenCalled();
		});

		it("preserves a write error and its cause", async() => {
			const cause = new Error("write failed");
			const failure = DEither.left("file-system-write-text-file-error", new DSFile.WriteTextFileError(cause));
			TESTImplementation.set("writeTextFile", () => Promise.resolve(failure));

			const result = await DCreateRender.renderTemplateEntry(directory, entry);
			const error = DEither.unwrapByInformationOrThrow(result, "file-system-write-text-file-error");

			expect(result).toBe(failure);
			expect(error.cause).toBe(cause);
		});
	});

	describe("renderTemplateEntries", () => {
		it("accepts an empty set of templates without file operations", async() => {
			const result = await DCreateRender.renderTemplateEntries(directory, []);

			DEither.unwrapByInformationOrThrow(result, "ok");
			expect(ensureDirectory).not.toHaveBeenCalled();
			expect(writeTextFile).not.toHaveBeenCalled();
		});

		it("writes all entries in their declared order", async() => {
			const result = await DCreateRender.renderTemplateEntries(directory, [
				entry,
				{
					path: DPath.declarePath("other.txt"),
					content: "other content",
				},
			]);

			DEither.unwrapByInformationOrThrow(result, "ok");
			expect(writeTextFile).toHaveBeenCalledTimes(2);
			expect(writeTextFile).toHaveBeenNthCalledWith(1, "/project/deep/custom/main.txt", "custom content");
			expect(writeTextFile).toHaveBeenNthCalledWith(2, "/project/other.txt", "other content");
		});

		it("stops at the first directory failure", async() => {
			const failure = DEither.left("file-system-ensure-directory-error", new DSFile.EnsureDirectoryError(new Error("parent failed")));
			const failingEnsure = vi.fn(() => Promise.resolve(failure));
			TESTImplementation.set("ensureDirectory", failingEnsure);

			const result = await DCreateRender.renderTemplateEntries(directory, [entry, entry]);

			expect(result).toBe(failure);
			expect(failingEnsure).toHaveBeenCalledOnce();
			expect(writeTextFile).not.toHaveBeenCalled();
		});

		it("stops at a write failure after previously successful entries", async() => {
			const failure = DEither.left("file-system-write-text-file-error", new DSFile.WriteTextFileError(new Error("write failed")));
			const failingWrite = vi.fn()
				.mockResolvedValueOnce(DEither.right("file-system-write-text-file"))
				.mockResolvedValueOnce(failure);
			TESTImplementation.set("writeTextFile", failingWrite);

			const result = await DCreateRender.renderTemplateEntries(directory, [entry, entry, entry]);

			expect(result).toBe(failure);
			expect(failingWrite).toHaveBeenCalledTimes(2);
			expect(ensureDirectory).toHaveBeenCalledTimes(2);
		});
	});
});
