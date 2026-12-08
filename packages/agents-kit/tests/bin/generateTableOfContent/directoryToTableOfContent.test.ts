import { directoryToTableOfContent } from "../../../bin/generateTableOfContent/directoryToTableOfContent";
import * as DEither from "@duplojs/lang/either";
import * as DCommon from "@duplojs/lang/common";
import * as DGenerator from "@duplojs/lang/generator";
import * as DPath from "@duplojs/lang/path";
import * as DString from "@duplojs/lang/string";
import { TESTImplementation, setEnvironment } from "@duplojs/server";
import * as DSFile from "@duplojs/server/file";

describe("directoryToTableOfContent", () => {
	beforeEach(() => setEnvironment("TEST"));
	afterEach(() => {
		TESTImplementation.clear();
		setEnvironment("NODE");
	});

	it("orders numbered chapters numerically beyond 90", async() => {
		TESTImplementation.set("walkDirectory", (path) => Promise.resolve(DEither.right(
			"file-system-walk-directory",
			path === "/docs"
				? DGenerator.map(
					["/docs/100-plugins", "/docs/20-route", "/docs/90-connectors", "/docs/10-hub"],
					(value) => DSFile.createFolderInterface(DPath.createAbsoluteOrThrow(value)),
				)
				: DGenerator.map(
					[DPath.declarePath("index.md"), DPath.declarePath("index.llms.md")],
					(value) => DSFile.createFileInterface(
						DPath.createAbsoluteOrThrow(DPath.resolveRelative([path, value])),
					),
				),
		)));
		TESTImplementation.set("readTextFile", () => Promise.resolve(DEither.right("file-system-read-text-file", "## Chapter")));

		const result = await directoryToTableOfContent({
			inputPathFolder: DPath.declareAbsolutePath("/docs"),
			outputPathFolderFile: DPath.declareAbsolutePath("/output"),
			isIgnore: DPath.createMatcher([]),
		});
		const content = DEither.unwrapByInformationOrThrow(result, "render-success");

		expect(content).toBe(DString.join([
			"## [Chapter](../docs/10-hub/index.llms.md)",
			"## [Chapter](../docs/20-route/index.llms.md)",
			"## [Chapter](../docs/90-connectors/index.llms.md)",
			"## [Chapter](../docs/100-plugins/index.llms.md)",
		], "\n\n"));
	});

	it("omits ordinary files, unnamed files and empty chapters", async() => {
		TESTImplementation.set("walkDirectory", (path) => Promise.resolve(DEither.right(
			"file-system-walk-directory",
			path === "/docs"
				? DGenerator.map([DPath.declareAbsolutePath("/docs/10-empty")], DSFile.createFolderInterface)
				: DGenerator.map(
					["/docs/10-empty/readme.md", "/"],
					(value) => DSFile.createFileInterface(DPath.createAbsoluteOrThrow(value)),
				),
		)));

		const result = await directoryToTableOfContent({
			inputPathFolder: DPath.declareAbsolutePath("/docs"),
			outputPathFolderFile: DPath.declareAbsolutePath("/output"),
			isIgnore: DPath.createMatcher([]),
		});
		const content = DEither.unwrapByInformationOrThrow(result, "render-success");

		expect(content).toBe("");
	});

	it("propagates a child directory failure", async() => {
		class WalkFailure extends DCommon.DuploJSError.parentClass("file-system-walk-directory-error", Error) {}
		const error = new WalkFailure(new Error("Cannot list chapter"));
		const failure = DEither.left("file-system-walk-directory-error", error);
		TESTImplementation.set("walkDirectory", (path) => Promise.resolve(
			path === "/docs"
				? DEither.right(
					"file-system-walk-directory",
					DGenerator.map([DPath.declareAbsolutePath("/docs/10-child")], DSFile.createFolderInterface),
				)
				: failure,
		));

		const result = await directoryToTableOfContent({
			inputPathFolder: DPath.declareAbsolutePath("/docs"),
			outputPathFolderFile: DPath.declareAbsolutePath("/output"),
			isIgnore: DPath.createMatcher([]),
		});
		const actualError = DEither.unwrapByInformationOrThrow(result, "file-system-walk-directory-error");

		expect(actualError).toBe(error);
	});

	it("stops at an indexed summary instead of listing its children", async() => {
		const walk = vi.fn(() => Promise.resolve(DEither.right(
			"file-system-walk-directory",
			DGenerator.concat(
				DGenerator.map(["/docs/index.md", "/docs/index.llms.md"], (path) => DSFile.createFileInterface(DPath.createAbsoluteOrThrow(path))),
				[DSFile.createFolderInterface(DPath.declareAbsolutePath("/docs/10-child"))],
			),
		)));
		TESTImplementation.set("walkDirectory", walk);
		TESTImplementation.set("readTextFile", () => Promise.resolve(DEither.right("file-system-read-text-file", "## Client\n\nDescription.")));

		const result = await directoryToTableOfContent({
			inputPathFolder: DPath.declareAbsolutePath("/docs"),
			outputPathFolderFile: DPath.declareAbsolutePath("/output"),
			isIgnore: DPath.createMatcher([]),
		});
		expect(DEither.unwrapByInformationOrThrow(result, "render-success")).toContain("## [Client](../docs/index.llms.md)");
		expect(walk).toHaveBeenCalledTimes(1);
	});

	it("continues through a grouping index without a summary", async() => {
		const walk = vi.fn((path: string & DPath.Path) => Promise.resolve(DEither.right(
			"file-system-walk-directory",
			path === "/docs"
				? DGenerator.concat(
					[DSFile.createFileInterface(DPath.declareAbsolutePath("/docs/index.md"))],
					[DSFile.createFolderInterface(DPath.declareAbsolutePath("/docs/10-child"))],
				)
				: DGenerator.map(
					["/docs/10-child/index.md", "/docs/10-child/index.llms.md"],
					(value) => DSFile.createFileInterface(DPath.createAbsoluteOrThrow(value)),
				),
		)));
		TESTImplementation.set("walkDirectory", walk);
		TESTImplementation.set("readTextFile", (path) => Promise.resolve(DEither.right(
			"file-system-read-text-file",
			path === "/docs/index.md" ? "## Vue" : "### Layouts",
		)));

		const result = await directoryToTableOfContent({
			inputPathFolder: DPath.declareAbsolutePath("/docs"),
			outputPathFolderFile: DPath.declareAbsolutePath("/output"),
			isIgnore: DPath.createMatcher([]),
		});
		const content = DEither.unwrapByInformationOrThrow(result, "render-success");
		expect(content).toContain("## Vue");
		expect(content).toContain("### [Layouts](../docs/10-child/index.llms.md)");
		expect(walk).toHaveBeenCalledTimes(2);
	});
});
