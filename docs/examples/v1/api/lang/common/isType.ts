import * as DCommon from "@duplojs-v1/lang/common";

declare const input: string | number;

if (DCommon.isType(input, "string")) {
	const text = input;
	//    ^?
}

// true
DCommon.isType(42, "number");
