import * as DCreateTemplates from "@scripts/templates";
import * as DCreatePackageName from "@scripts/normalizePackageName";
import * as DEither from "@duplojs/lang/either";

describe("readmeTemplate", () => {
	it.each(["my-project", "other-project"])("renders the minimal README for %s", (name) => {
		const projectName = DEither.unwrapByInformationOrThrow(DCreatePackageName.PackageName.parse(name), "parse-success");
		const result = DCreateTemplates.readmeTemplate(projectName);

		expect(result).toStrictEqual({
			path: "README.md",
			content: `# ${name}\n\nTypeScript project built with DuploJS.\n\nRun the project with \`pnpm start\`.\n\nOpen the project in VS Code and install the recommended Oxc and TypeScript 7 extensions.\nWorkspace settings use the project's TypeScript version and apply Oxlint fixes on save.\nInitialize business files with \`dentity\`, \`dfact\`, \`daggregate\` and \`dusecase\`.\nInside an entity namespace, use \`dnewtype\` and \`dtaggedobject\` to declare exported NewTypes and tagged objects.\n`,
		});
	});
});
