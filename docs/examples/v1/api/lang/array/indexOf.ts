import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

const values = ["a", "b", "a"];
// Result: 0.
const first = DArray.indexOf(values, "a");
//    ^?
// Result: 2.
const fromSecond = DArray.indexOf(values, "a", 1);
// Result: undefined.
const missing = DArray.indexOf(values, "c");

// Result: 1.
const piped = DCommon.pipe(
	values,
	DArray.indexOf("b"),
);
