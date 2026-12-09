import * as DCommon from "@duplojs-v1/lang/common";

declare const input: string | number;

DCommon.asserts(input, DCommon.isType("string"));

const name = input;
//    ^?
