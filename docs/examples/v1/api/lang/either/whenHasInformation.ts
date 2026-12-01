import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

declare const input: DEither.Success<"saved"> | DEither.Left<"invalid", string>;
const direct = DEither.whenHasInformation(
	input,
	"invalid",
	(value) => `reason:${value}`,
);
void direct;
//    ^?


// The curried form fits into a pipe.
const piped = DCommon.pipe(
	input,
	DEither.whenHasInformation(
		"invalid",
		(value) => `reason:${value}`,
	),
);




