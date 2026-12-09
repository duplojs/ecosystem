import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

declare const input: string | number;

const isString = (value: string | number): value is string => typeof value === "string";

const result = DCommon.pipe(
	input,
	DCommon.when(
		DCommon.toCurriedPredicate(isString),
		(value) => {
			const text = value;
			//    ^?
			return DString.toUpperCase(text);
		},
	),
);
void result;
//    ^?
