import * as DPath from "@duplojs/lang/path";
import { type TemplateEntry } from "@scripts/render";

export function infrastructureUseCasesTemplate(): TemplateEntry {
	const content = `import * as DInvocation from "@duplojs/lang/invocation";
import * as UseCases from "@applications/useCases";
import * as Adapters from "@adapters";

export const useCases = DInvocation.resolveReaders(
	UseCases,
	Adapters,
);
`;

	return {
		path: DPath.declarePath("src/infrastructure/useCases/index.ts"),
		content,
	};
}
