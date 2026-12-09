import * as DCommon from "@duplojs-v1/lang/common";

declare const value: string | number | boolean;

if (DCommon.or(value, [DCommon.isType("string"), DCommon.isType("number")])) {
	const label = value;
	//    ^?
}
