import * as DInvocation from "@duplojs-v1/lang/invocation";

const step = DInvocation.createStep(
	"Type-Driven Design",
	(id: string) => ({ id }),
);

const result = step.run(
	({ output, nextFunction }) => {
		if (output.length === 0) {
			return { id: "unassigned" };
		}

		return nextFunction("42");
	},
);
void result;
//    ^?
