import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

declare const input: string[];

const result = DArray.unshift(input, "start", [3, 4]);
//    ^?
const piped = DCommon.pipe(
	[1, 2],
	DArray.unshift(3),
);
// [3, 1, 2]
