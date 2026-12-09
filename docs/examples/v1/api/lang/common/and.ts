import * as DCommon from "@duplojs-v1/lang/common";

declare const value: string | number | null;

if (DCommon.and(value, [DCommon.isType("string"), DCommon.truthy])) {
	const name = value;
	//    ^?
}

// false, because the string is empty
DCommon.and("", [DCommon.isType("string"), DCommon.truthy]);
