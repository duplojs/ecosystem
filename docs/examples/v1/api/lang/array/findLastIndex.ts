import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

const values = [4, 3, 6];
// Result: 2.
const lastEvenIndex = DArray.findLastIndex(values, (value) => value % 2 === 0);
//    ^?
// Result: undefined.
const missing = DArray.findLastIndex(values, (value) => value > 10);

// Result: 1.
const lastSmallIndex = DCommon.pipe(
	values,
	DArray.findLastIndex((value: number) => value < 5),
);
