import * as DCreateTemplates from "@scripts/templates";
import * as DCreatePackageName from "@scripts/normalizePackageName";
import * as DEither from "@duplojs/lang/either";

describe("readmeTemplate", () => {
	it.each([
		{
			name: "my-project",
			content: "# my-project\n\nTypeScript project built with DuploJS.\n\nRun the project with `pnpm start`.\n",
		},
		{
			name: "other-project",
			content: "# other-project\n\nTypeScript project built with DuploJS.\n\nRun the project with `pnpm start`.\n",
		},
	])("renders the project name $name", ({ name, content }) => {
		const projectName = DEither.unwrapByInformationOrThrow(DCreatePackageName.PackageName.parse(name), "parse-success");
		const result = DCreateTemplates.readmeTemplate(projectName);

		expect(result).toStrictEqual({
			path: "README.md",
			content,
		});
	});
});
