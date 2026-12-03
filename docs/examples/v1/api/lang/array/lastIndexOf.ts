import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

const values = ["a", "b", "a"];
// Result: 2.
const last = DArray.lastIndexOf(values, "a");
//    ^?
// Result: 0.
const fromSecond = DArray.lastIndexOf(values, "a", 1);
// Result: undefined.
const missing = DArray.lastIndexOf(values, "c");

// Result: 1.
const piped = DCommon.pipe(
	values,
	DArray.lastIndexOf("b"),
);
