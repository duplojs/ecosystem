import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DNumber from "@duplojs-v1/lang/number";

const values = [1, 4, 6];
// Result: 4.
const firstEven = DArray.find(values, DNumber.isEven);
//    ^?
// Result: undefined.
const missing = DArray.find(values, (value) => value > 10);

// Result: 6.
const firstLarge = DCommon.pipe(
	values,
	DArray.find(DNumber.greaterThan(4)),
);
