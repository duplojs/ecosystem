import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function oxlintTemplate(): TemplateEntry {
	const content = `import { engineConfig, createOxlintOverride, oxlint } from "@duplojs/code-config/oxlint";

export default oxlint.defineConfig({
	extends: [engineConfig],
	overrides: [
		createOxlintOverride({
			files: ["**/*.ts"],
		}),
	],
	ignorePatterns: ["node_modules/**", "dist/**"],
});
`;

	return {
		path: DPath.declarePath("oxlint.config.ts"),
		content,
	};
}
