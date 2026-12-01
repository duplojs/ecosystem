import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

declare const input: DEither.Left<"invalid", string> | DEither.Success<"saved">;
const direct = DEither.whenIsSelectedOtherwise(
	input,
	{
		invalid: true,
		success: false,
	},
	(value) => `invalid:${value}`,
	(value) => DEither.unwrapRight(value),
);
// Direct and curried forms can be used in the same way.
const piped = DCommon.pipe(
	input,
	DEither.whenIsSelectedOtherwise(
		{
			invalid: true,
			success: false,
		},
		(value) => `invalid:${value}`,
		(value) => DEither.unwrapRight(value),
	),
);
