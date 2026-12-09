import * as DCommon from "@duplojs-v1/lang/common";

const approval = DCommon.createExternalPromise<string>();

function onApproval(name: string) {
	approval.resolve(name);
}

const message = approval.promise.then((name) => `Approved by ${name}`);
onApproval("Ada");

const result = await message;
// result: "Approved by Ada"
