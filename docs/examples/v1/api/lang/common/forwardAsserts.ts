import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

declare const input: string | number;

const label = DCommon.pipe(
	input,
	DCommon.forwardAsserts(DCommon.isType("string")),
	(value) => {
		const text = value;
		//    ^?
		return DString.toUpperCase(text);
	},
);
void label;
//    ^?
