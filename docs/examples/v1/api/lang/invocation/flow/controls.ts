import * as DInvocation from "@duplojs-v1/lang/invocation";

declare function saveDraft(content: string): Promise<string>;

const saveAtInterval = DInvocation.flow(
	DInvocation.throttling<string>("300ms"),
	DInvocation.timeout("100ms"),
	saveDraft,
);

const firstSave = saveAtInterval("First draft");
const secondSave = saveAtInterval("Second draft");
const lastSave = saveAtInterval("Final draft");

const firstResult = await firstSave;
//    ^?

const secondResult = await secondSave;
//    ^?

const lastResult = await lastSave;
//    ^?
