import * as DCommon from "@duplojs-v1/lang/common";

let attempts = 0;
const result = await DCommon.useAsyncRetry(
	() => Promise.resolve(++attempts),
	() => true,
	{ maxRetry: 2 },
);

// attempts: 2
// result: 2
