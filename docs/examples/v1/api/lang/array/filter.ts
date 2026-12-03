import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DNumber from "@duplojs-v1/lang/number";

declare const values: readonly number[] & DArray.MinElements<2> & DArray.MaxElements<4>;

const evenValues = DArray.filter(values, DNumber.isEven);
//    ^?
// Filtering can remove every element, so the minimum length is not retained.
const largeValues = DCommon.pipe(
	values,
	DArray.filter(DNumber.greaterThan(10)),
);
void largeValues;
//    ^?
