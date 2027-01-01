import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function tsconfigInfrastructureTemplate(): TemplateEntry {
	return {
		path: DPath.declarePath("tsconfig.json"),
		content: JSON.stringify({
			extends: "@duplojs/code-config/tsconfig/base.json",
			compilerOptions: {
				types: ["node"],
				paths: {
					"@domains": ["./src/business/domains/index.ts"],
					"@applications": ["./src/business/applications/index.ts"],
					"@applications/useCases": ["./src/business/applications/useCases/index.ts"],
					"@providers": ["./src/infrastructure/providers/index.ts"],
					"@useCases": ["./src/infrastructure/useCases/index.ts"],
					"@adapters": ["./src/infrastructure/adapters/index.ts"],
				},
			},
			include: ["src/**/*.ts"],
		}, null, 2),
	};
}
