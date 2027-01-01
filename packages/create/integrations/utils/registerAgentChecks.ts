import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import * as DPath from "@duplojs/lang/path";
import * as DSFile from "@duplojs/server/file";
import * as DString from "@duplojs/lang/string";
import { outputDirectory } from "./helpers";

export function registerAgentChecks() {
	it("installs every distributed skill and writes the agent instructions", async() => {
		const distributedSkillsDirectory = DPath.resolveFrom(outputDirectory, [DPath.declarePath("node_modules/@duplojs/agents-kit/skills")]);
		const installedSkillsDirectory = DPath.resolveFrom(outputDirectory, [DPath.declarePath(".agents/skills")]);
		const instructionsPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath("AGENTS.md")]);
		const distributedSkills = await DCommon.asyncPipe(
			DSFile.readDirectory(distributedSkillsDirectory),
			DEither.unwrapByInformationOrThrow("file-system-read-directory"),
		);
		const expectedSkills = DCommon.pipe(
			distributedSkills,
			DArray.map((skill) => `duplojs-${skill}`),
			DArray.sort(DString.sortCompare),
		);
		const installedSkills = await DCommon.asyncPipe(
			DSFile.readDirectory(installedSkillsDirectory),
			DEither.unwrapByInformationOrThrow("file-system-read-directory"),
			DArray.sort(DString.sortCompare),
		);
		const instructions = await DCommon.asyncPipe(
			DSFile.readTextFile(instructionsPath),
			DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
		);

		expect(expectedSkills).not.toHaveLength(0);
		expect(installedSkills).toStrictEqual(expectedSkills);
		expect(instructions).toContain("@duplojs/agents-kit/docs/concepts.llms.md");
	});
}
