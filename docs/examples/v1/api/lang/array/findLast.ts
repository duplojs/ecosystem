import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DNumber from "@duplojs-v1/lang/number";

const values = [1, 4, 6];
// Result: 6.
const lastEven = DArray.findLast(values, DNumber.isEven);
//    ^?
// Result: undefined.
const missing = DArray.findLast(values, (value) => value > 10);

// Result: 4.
const lastSmall = DCommon.pipe(
	values,
	DArray.findLast(DNumber.lessThan(6)),
);
