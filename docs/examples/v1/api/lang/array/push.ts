import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

declare const input: string[];
const result = DArray.push(input, true, [3, 4]);
//    ^?
const piped = DCommon.pipe(
	[1, 2],
	DArray.push(3),
);
// [1, 2, 3]
