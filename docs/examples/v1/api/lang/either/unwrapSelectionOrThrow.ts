import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

declare const result: DEither.Success<"saved"> | DEither.Left<"missing", Error>;

const saved = DEither.unwrapSelectionOrThrow(result, {
	success: true,
	missing: false,
});
const selectedValue = saved;
//    ^?



const piped = DCommon.pipe(
	result,
	DEither.unwrapSelectionOrThrow({
		success: true,
		missing: false,
	}),
);
// A missing result throws HasNotSelectedInformationError.
