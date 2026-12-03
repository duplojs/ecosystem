import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

declare const input: number[];

const result = DArray.concat(input, ["ready"], [true]);
//    ^?
const piped = DCommon.pipe(
	input,
	DArray.concat([3, 4]),
);
