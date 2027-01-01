#!/usr/bin/env node

import * as DCommon from "@duplojs/lang/common";
import * as DArray from "@duplojs/lang/array";
import * as DPath from "@duplojs/lang/path";
import * as DEither from "@duplojs/lang/either";
import * as DSCommand from "@duplojs/server/command";
import * as DSCommon from "@duplojs/server/common";
import * as DSDataStructure from "@duplojs/server/dataStructure";
import * as DSFile from "@duplojs/server/file";
import { renderTemplateEntries } from "@scripts/render";
import { templateEntries } from "@scripts/templates";
import { getVersion } from "@scripts/getVersion";
import { normalizePackageName } from "@scripts/normalizePackageName";

const command = await DSCommand.exec(
	{
		displayName: "create-duplojs",
		description: "Create a TypeScript project with DuploJS",
		options: [
			DSCommand.createBooleanOption("force", {
				description: "Write into a non-empty directory and overwrite files with matching names",
			}),
		],
		subjects: [
			DSCommand.createArgument(
				"directory",
				DSDataStructure.folder(),
				{
					optional: true,
					description: "Destination directory (default: duplojs-project; use . for the current directory)",
				},
			),
		],
	},
	async({ args, options }) => {
		const currentWorkDirectory = DCommon.pipe(
			DSCommon.getCurrentWorkDirectory(),
			DEither.unwrapRight,
		);

		if (DEither.isLeft(currentWorkDirectory)) {
			DCommon.print(currentWorkDirectory, "error");
			DSCommon.exitProcess(1);
			return;
		}

		const projectDirectory = DPath.resolveFrom(
			currentWorkDirectory,
			[
				args.directory?.path
				?? DPath.declarePath("duplojs-project"),
			],
		);

		const projectName = DCommon.pipe(
			DEither.rightPipe(
				projectDirectory,
				DPath.getBaseName,
				DEither.toMaybe,
				normalizePackageName,
			),
			DEither.unwrapRight,
		);

		if (DEither.isLeft(projectName)) {
			DCommon.print(projectName, "error");
			DSCommon.exitProcess(1);
			return;
		}

		const packageVersion = await DCommon.asyncPipe(
			getVersion(),
			DEither.unwrapRight,
		);

		if (DEither.isLeft(packageVersion)) {
			DCommon.print(packageVersion, "error");
			DSCommon.exitProcess(1);
			return;
		}

		const result = await DEither.rightAsyncPipe(
			DSFile.makeDirectory(
				projectDirectory,
				{ recursive: true },
			),
			() => options.force
				? DEither.ok()
				: DEither.rightAsyncPipe(
					DSFile.readDirectory(projectDirectory),
					(entries) => DArray.lengthEqual(entries, 0)
						? DEither.ok()
						: DEither.left("project-directory-not-empty", projectDirectory),
				),
			() => renderTemplateEntries(
				projectDirectory,
				templateEntries({
					projectName,
					packageVersion,
				}),
			),
		);

		if (DEither.isLeft(result)) {
			const message = DEither.hasInformation(result, "project-directory-not-empty")
				? `Directory "${DEither.unwrapLeft(result)}" is not empty. Use --force to write into it.`
				: result;

			DCommon.print(message, "error");
			DSCommon.exitProcess(1);
		}
	},
);

if (DEither.isLeft(command)) {
	DSCommon.exitProcess(1);
}
