import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

declare const result: (
	| DEither.Success<"saved">
	| DEither.Left<"missing", Error>
	| DEither.Fail
);

const saved = DEither.unwrapByInformationOrThrow(result, "success");
//    ^?



const value = DCommon.pipe(
	result,
	DEither.unwrapByInformationOrThrow(["success", "missing"]),
);
const extracted = value;
//    ^?



// A Fail throws HasNotInformationError in both calls.
