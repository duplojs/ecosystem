import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

declare const input: DEither.Success<"saved"> | DEither.Left<"missing", string>;

const direct = DEither.whenIsRightOtherwise(
	input,
	(value) => `right:${value}`,
	(value) => `left:${DEither.unwrapLeft(value)}`,
);
// Direct and curried forms can be used in the same way.
const piped = DCommon.pipe(
	input,
	DEither.whenIsRightOtherwise(
		(value) => `right:${value}`,
		(value) => `left:${DEither.unwrapLeft(value)}`,
	),
);
