import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

declare const availability: (
	| DEither.Right<"available", string>
	| DEither.Right<"reserved", string>
	| DEither.Left<"missing">
);

const result = DCommon.pipe(
	availability,
	DEither.keepAsRightByInformation("available"),
);
void result;
//    ^?






