import * as DCreateTemplates from "@scripts/templates";

describe("rolldownTemplate", () => {
	it("configures HTTP contracts and selected runtime slices for the client SDK", () => {
		const result = DCreateTemplates.rolldownTemplate();

		expect(result).toStrictEqual({
			path: "rolldown.sdk.config.ts",
			content: "import { defineConfig } from \"rolldown\";\nimport { dts } from \"rolldown-plugin-dts\";\nimport { generateRoutesTypesRolldown, generateSlicesRolldown } from \"@duplojs/http/codeGenerator\";\nimport * as DCommon from \"@duplojs/lang/common\";\nimport * as DPath from \"@duplojs/lang/path\";\n\nexport default defineConfig([\n\t{\n\t\ttreeshake: true,\n\t\texternal: [/^@duplojs\\//],\n\t\ttsconfig: \"tsconfig.json\",\n\t\tplugins: [\n\t\t\tgenerateRoutesTypesRolldown({\n\t\t\t\ttsconfig: DPath.declarePath(\"tsconfig.json\"),\n\t\t\t\tpattern: [\"**/src/infrastructure/http/routes\"],\n\t\t\t}),\n\t\t\t...dts({\n\t\t\t\tgenerator: \"tsgo\",\n\t\t\t\ttsconfig: \"tsconfig.json\",\n\t\t\t\temitDtsOnly: true,\n\t\t\t\ttsgo: {\n\t\t\t\t\tmoduleUrl: import.meta.resolve(\"typescript\"),\n\t\t\t\t\tvfs: true,\n\t\t\t\t},\n\t\t\t}),\n\t\t],\n\t\toutput: {\n\t\t\tdir: \"dist/sdk/routes\",\n\t\t\tcleanDir: true,\n\t\t},\n\t},\n\t{\n\t\ttreeshake: true,\n\t\texternal: [/^@duplojs\\//],\n\t\ttsconfig: \"tsconfig.json\",\n\t\tplugins: [\n\t\t\tgenerateSlicesRolldown({\n\t\t\t\tworkDirectory: DPath.declarePath(\"src\"),\n\t\t\t\tslices: [\n\t\t\t\t\t{\n\t\t\t\t\t\tname: DCommon.cast(\"domains\"),\n\t\t\t\t\t\tpattern: [\n\t\t\t\t\t\t\t\"business/domains/entities\",\n\t\t\t\t\t\t\t\"business/domains/refinements\",\n\t\t\t\t\t\t\t\"business/domains/types\",\n\t\t\t\t\t\t],\n\t\t\t\t\t},\n\t\t\t\t],\n\t\t\t}),\n\t\t\t...dts({\n\t\t\t\tgenerator: \"tsgo\",\n\t\t\t\ttsconfig: \"tsconfig.json\",\n\t\t\t\ttsgo: {\n\t\t\t\t\tmoduleUrl: import.meta.resolve(\"typescript\"),\n\t\t\t\t\tvfs: true,\n\t\t\t\t},\n\t\t\t}),\n\t\t],\n\t\toutput: {\n\t\t\tdir: \"dist/sdk/slices\",\n\t\t\tformat: \"esm\",\n\t\t\tcleanDir: true,\n\t\t},\n\t},\n]);\n",
		});
	});
});
