import * as DCommon from "@duplojs-v1/lang/common";

const input = {
	label: "score",
	values: [{ toJSON() {
		return "42 points" as const;
	} }],
};
const converted = DCommon.toJSON(input);
//    ^?

// { label: "score", values: ["42 points"] }
void converted;
