import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

const values = ["a", "b", "c", "d"] as const;

const middle = DCommon.pipe(
	values,
	DArray.slice(1, 3),
);
void middle;
//    ^?
// ["b", "c"]
