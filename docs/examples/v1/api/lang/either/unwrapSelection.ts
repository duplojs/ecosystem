import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

declare const result: DEither.Success<"saved"> | DEither.Left<"missing", Error>;

const selected = DEither.unwrapSelection(
	result,
	{
		success: true,
		missing: false,
	},
);
void selected;
//    ^?



const piped = DCommon.pipe(
	result,
	DEither.unwrapSelection({
		success: true,
		missing: false,
	}),
);
