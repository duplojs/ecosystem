import * as DSCommand from "@duplojs/server/command";
import * as DCommon from "@duplojs/lang/common";
import * as DString from "@duplojs/lang/string";
import { installSkillCommand } from "./install";
import { updateSkillsCommand } from "./update";
import { SkillEnum } from "./skill";

export * from "./install";
export * from "./update";
export * from "./skill";

export const skillsCommand = DSCommand.create(
	"skills",
	{
		description: "List, install or update DuploJS skills",
		options: [
			DSCommand.createBooleanOption("list", {
				description: "List available skills without installing them",
			}),
		],
		subjects: [installSkillCommand, updateSkillsCommand],
	},
	({ options }) => {
		if (options.list) {
			DCommon.pipe(
				SkillEnum.toTuple(),
				DString.join("\n"),
				DCommon.print,
			);
		}
	},
);
