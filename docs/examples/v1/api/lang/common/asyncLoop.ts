import * as DCommon from "@duplojs-v1/lang/common";

const responses = ["pending", "pending", "ready"];

const result = await DCommon.asyncLoop<string>(async({ count, next, exit }) => {
	const response = await Promise.resolve(responses[count]);

	return response === "ready" ? exit(response) : next();
});

// count: 0, 1, 2
// result: "ready"
