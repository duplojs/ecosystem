import * as DCommon from "@duplojs-v1/lang/common";

declare const value: Date | string;

if (DCommon.instanceOf(value, Date)) {
	const date = value;
	//    ^?
}

// true
DCommon.instanceOf(new Date(), Date);
// false
DCommon.instanceOf("2025-01-01", Date);
