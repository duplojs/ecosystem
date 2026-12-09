import * as DCommon from "@duplojs-v1/lang/common";

const input = {
	name: "Ada",
	scores: [{
		value: 12,
		display() {
			return "12 points" as const;
		},
	}],
};
const displayed = DCommon.transformer(input, "display");
//    ^?

// { name: "Ada", scores: ["12 points"] }
