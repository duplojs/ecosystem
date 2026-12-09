import * as DCommon from "@duplojs-v1/lang/common";

const input = {
	label: "score",
	values: [{ toNative() {
		return 42 as const;
	} }],
};
const converted = DCommon.toNative(input);
//    ^?

// { label: "score", values: [42] }
void converted;
