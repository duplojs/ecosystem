import * as DInvocation from "@duplojs-v1/lang/invocation";
import * as DString from "@duplojs-v1/lang/string";

function prepareBook(title: string) {
	const normalizedTitle = DString.trim(title);

	return DInvocation.createStep(
		{ title: normalizedTitle },
		(id: string) => ({
			id,
			title: normalizedTitle,
		}),
	);
}

declare function allocateId(title: string): Promise<string>;

const step = prepareBook("  Type-Driven Design  ");

const book = await step.run(
	async({ output, nextFunction }) => {
		const id = await allocateId(output.title);

		return nextFunction(id);
	},
);
void book;
//    ^?
