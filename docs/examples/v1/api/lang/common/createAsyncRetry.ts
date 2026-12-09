import * as DCommon from "@duplojs-v1/lang/common";

let attempts = 0;
const load = DCommon.createAsyncRetry(
	(name: string) => {
		attempts += 1;
		return Promise.resolve(
			attempts % 2 === 1
				? "pending"
				: name,
		);
	},
	DCommon.equal("pending"),
	{ maxRetry: 3 },
);

const first = await load("Ada");
const second = await load("Grace");
// first: "Ada", second: "Grace", attempts: 4
