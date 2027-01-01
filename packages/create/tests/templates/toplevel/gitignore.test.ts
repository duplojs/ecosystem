import * as DCreateTemplates from "@scripts/templates";

describe("gitignoreTemplate", () => {
	it("ignores dependencies, intermediate declarations and generated route contracts", () => {
		expect(DCreateTemplates.gitignoreTemplate()).toStrictEqual({
			path: ".gitignore",
			content: "node_modules/\ndist/\n",
		});
	});
});
