import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

declare const input: string | readonly number[];

if (DArray.is(input)) {
	void input;
	//    ^?
}

const result = DCommon.pipe(
	input,
	DCommon.when(
		DArray.is,
		DArray.length,
	),
);
void result;
//    ^?
