import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

declare const result: DEither.Success<"saved"> | DEither.Left<"missing", Error>;
const selected = DEither.unwrapByInformation(result, "success");
//    ^?


const values = DCommon.pipe(
	result,
	DEither.unwrapByInformation(["success", "missing"]),
);
void values;
//    ^?
