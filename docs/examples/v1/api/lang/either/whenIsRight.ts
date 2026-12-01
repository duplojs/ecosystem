import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

declare const input: DEither.Success<"saved"> | DEither.Left<"missing", string>;
const direct = DEither.whenIsRight(input, (value) => `status:${value}`);
//    ^?


// The curried form fits into a pipe.
const piped = DCommon.pipe(
	input,
	DEither.whenIsRight((value) => `status:${value}`),
);
