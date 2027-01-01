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
import { initializeProject } from "@scripts/initializeProject";

const command = await DSCommand.exec(
	{
		displayName: "create-duplojs",
		description: "Create a TypeScript project with DuploJS",
		options: [
			DSCommand.createBooleanOption("skip-install", {
				description: "Generate files without installing dependencies, skills or agent instructions",
			}),
			DSCommand.createBooleanOption("only-install", {
				description: "Install dependencies, skills and agent instructions without generating files",
			}),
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
		if (options["skip-install"] && options["only-install"]) {
			DCommon.print("Options --skip-install and --only-install cannot be used together.", "error");
			DSCommon.exitProcess(1);
			return;
		}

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

		if (options["only-install"]) {
			const result = initializeProject(projectDirectory);

			if (DEither.isLeft(result)) {
				DCommon.print(result, "error");
				DSCommon.exitProcess(1);
			}

			return;
		}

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

		const directoryCreation = await DSFile.makeDirectory(
			projectDirectory,
			{ recursive: true },
		);

		if (DEither.isLeft(directoryCreation)) {
			DCommon.print(directoryCreation, "error");
			DSCommon.exitProcess(1);
			return;
		}

		if (!options.force) {
			const entries = await DCommon.asyncPipe(
				DSFile.readDirectory(projectDirectory),
				DEither.unwrapRight,
			);

			if (DEither.isLeft(entries)) {
				DCommon.print(entries, "error");
				DSCommon.exitProcess(1);
				return;
			}

			if (!DArray.lengthEqual(entries, 0)) {
				DCommon.print(`Directory "${projectDirectory}" is not empty. Use --force to write into it.`, "error");
				DSCommon.exitProcess(1);
				return;
			}
		}

		const rendering = await renderTemplateEntries(
			projectDirectory,
			templateEntries({
				projectName,
				packageVersion,
			}),
		);

		if (DEither.isLeft(rendering)) {
			DCommon.print(rendering, "error");
			DSCommon.exitProcess(1);
			return;
		}

		if (options["skip-install"]) {
			return;
		}

		const initialization = initializeProject(projectDirectory);

		if (DEither.isLeft(initialization)) {
			DCommon.print(initialization, "error");
			DSCommon.exitProcess(1);
		}
	},
);

if (DEither.isLeft(command)) {
	DSCommon.exitProcess(1);
}
