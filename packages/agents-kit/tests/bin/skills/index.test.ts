import { SkillEnum, skillsCommand } from "@scripts/bin/skills";
import type * as DCommon from "@duplojs/lang/common";
import * as DString from "@duplojs/lang/string";
import * as DSCommand from "@duplojs/server/command";

describe("skillsCommand", () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("exposes the skills command group", async() => {
		const print = vi.spyOn(console, "info").mockImplementation(() => {});
		const error = DSCommand.createError("skills");

		const result = await skillsCommand.execute([], error);

		type _CheckCommand = DCommon.ExpectType<typeof skillsCommand, DSCommand.Command<"skills">, "strict">;

		expect(result).toBeUndefined();
		expect(error.issues).toEqual([]);
		expect(print).not.toHaveBeenCalled();
	});

	it("lists the installable skill names", async() => {
		const print = vi.spyOn(console, "info").mockImplementation(() => {});
		const error = DSCommand.createError("skills");
		const expected = DString.join(SkillEnum.toTuple(), "\n");

		const result = await skillsCommand.execute(["--list"], error);

		expect(result).toBeUndefined();
		expect(error.issues).toEqual([]);
		expect(print).toHaveBeenCalledExactlyOnceWith(expected);
	});

	it("rejects a value supplied to the list flag", async() => {
		const print = vi.spyOn(console, "info").mockImplementation(() => {});
		const error = DSCommand.createError("skills");

		const result = await skillsCommand.execute(["--list=false"], error);

		expect(result).toBe(DSCommand.SymbolCommandError);
		expect(error.issues).toHaveLength(1);
		expect(print).not.toHaveBeenCalled();
	});
});
