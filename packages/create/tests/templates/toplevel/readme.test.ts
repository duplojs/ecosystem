import * as DCreateTemplates from "@scripts/templates";
import * as DCreatePackageName from "@scripts/normalizePackageName";
import * as DEither from "@duplojs/lang/either";

describe("readmeTemplate", () => {
	it.each(["my-project", "other-project"])("renders the minimal README for %s", (name) => {
		const projectName = DEither.unwrapByInformationOrThrow(DCreatePackageName.PackageName.parse(name), "parse-success");
		const result = DCreateTemplates.readmeTemplate(projectName);

		expect(result).toStrictEqual({
			path: "README.md",
			content: `# ${name}\n\nTypeScript project built with DuploJS.\n\nRun the project with \`pnpm start\`.\n`,
		});
	});
});
