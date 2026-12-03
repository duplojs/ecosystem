import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

declare const values: readonly number[] & DArray.MinElements<2> & DArray.MaxElements<4>;

const labels = DCommon.pipe(
	values,
	DArray.map((value) => `item-${value}`),
);
void labels;
//    ^?
