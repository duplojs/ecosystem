import { execSync } from "node:child_process";
import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import type * as DPath from "@duplojs/lang/path";
import * as DEither from "@duplojs/lang/either";

export function initializeProject(
	projectDirectory: string & DPath.Absolute,
) {
	return DCommon.pipe(
		[
			"pnpm install",
			"pnpm exec duplojs-agents-kit skills install",
			"pnpm exec duplojs-agents-kit setup",
		],
		DArray.reduce(
			DArray.reduceFrom(DEither.ok()),
			({ element: command, lastValue, next, exit }) => {
				const result = DEither.safeCallback(() => execSync(command, {
					cwd: projectDirectory,
					stdio: "inherit",
				}));

				if (DEither.isLeft(result)) {
					return exit(DEither.left("project-initialization-error", {
						command,
						cause: DEither.unwrapLeft(result),
					}));
				}

				return next(lastValue);
			},
		),
	);
}
