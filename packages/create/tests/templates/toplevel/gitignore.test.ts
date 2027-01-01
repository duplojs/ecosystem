import * as DCreateTemplates from "@scripts/templates";

describe("gitignoreTemplate", () => {
	it("ignores dependencies, build output and local environment overrides", () => {
		expect(DCreateTemplates.gitignoreTemplate()).toStrictEqual({
			path: ".gitignore",
			content: "node_modules/\ndist/\n.env.local\n",
		});
	});
});
