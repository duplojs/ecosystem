import * as DPath from "@duplojs/lang/path";
import * as DEither from "@duplojs/lang/either";
import * as DSFile from "@duplojs/server/file";
import * as DCommon from "@duplojs/lang/common";
import * as DGenerator from "@duplojs/lang/generator";

export interface TemplateEntry {
	content: string;
	path: DPath.AnyPath;
}

export function renderTemplateEntry(
	projectWorkDirectory: string & DPath.Absolute,
	entry: TemplateEntry,
) {
	const destination = DPath.resolveFrom(projectWorkDirectory, [entry.path]);
	const parentDirectory = DPath.getParentFolderPath(destination) ?? projectWorkDirectory;

	return DEither.rightAsyncPipe(
		DSFile.ensureDirectory(parentDirectory),
		() => DSFile.writeTextFile(destination, entry.content),
	);
}

export function renderTemplateEntries(
	projectWorkDirectory: string & DPath.Absolute,
	entries: readonly TemplateEntry[],
) {
	return DCommon.pipe(
		entries,
		DGenerator.asyncReduce(
			DGenerator.reduceFrom(DEither.ok()),
			async({ item, lastValue, next, exit }) => {
				const result = await renderTemplateEntry(projectWorkDirectory, item);

				if (DEither.isLeft(result)) {
					return exit(result);
				}

				return next(lastValue);
			},
		),
	);
}
