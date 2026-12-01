import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

declare const input: DEither.Success<"saved"> | DEither.Left<"missing", Error>;
const direct = DEither.matchInformationOtherwise(
	input,
	{
		success: (value: "saved") => `stored:${value}`,
	},
	(value) => `missing:${DEither.unwrapLeft(value).message}`,
);
// Direct and curried forms can be used in the same way.
const piped = DCommon.pipe(
	input,
	DEither.matchInformationOtherwise(
		{
			success: (value: "saved") => `stored:${value}`,
		},
		(value) => `missing:${DEither.unwrapLeft(value).message}`,
	),
);
