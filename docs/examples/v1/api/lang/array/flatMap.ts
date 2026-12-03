import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

const words = ["red blue", "green"];

const colors = DArray.flatMap(words, (word) => word.split(" "));
//    ^?
// ["red", "blue", "green"]

const repeated = DCommon.pipe(
	[1, 2, 3],
	DArray.flatMap((value) => value > 1 ? [value, value] : []),
);
// [2, 2, 3, 3]
