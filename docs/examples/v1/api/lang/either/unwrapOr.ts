import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

const saved = DEither.unwrapOr(DEither.success("saved"), "fallback");
//    ^?



const missing = DCommon.pipe(
	DEither.left("missing"),
	DEither.unwrapOr("fallback"),
);

