import * as DInvocation from "@duplojs-v1/lang/invocation";

declare function saveDraft(content: string): Promise<string>;

const saveExclusively = DInvocation.flow(
	DInvocation.exclusive<string>(),
	saveDraft,
);

const firstSave = saveExclusively("First draft");
const concurrentSave = saveExclusively("Second draft");

const firstResult = await firstSave;
//    ^?

const concurrentResult = await concurrentSave;
//    ^?
