import * as DCommon from "@duplojs-v1/lang/common";

let attempts = 0;
const result = await DCommon.useAsyncRetry(
	() => {
		attempts += 1;
		return Promise.resolve(attempts < 3 ? "pending" : "ready");
	},
	(status) => status === "pending",
	{ maxRetry: 4 },
);

// attempts: 3
// result: "ready"
