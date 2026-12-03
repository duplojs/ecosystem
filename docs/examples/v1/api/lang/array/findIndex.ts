import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

const values = [4, 3, 6];
// Result: 0.
const firstEvenIndex = DArray.findIndex(values, (value) => value % 2 === 0);
//    ^?
// Result: undefined.
const missing = DArray.findIndex(values, (value) => value > 10);

// Result: 2.
const firstLargeIndex = DCommon.pipe(
	values,
	DArray.findIndex((value: number) => value > 4),
);
