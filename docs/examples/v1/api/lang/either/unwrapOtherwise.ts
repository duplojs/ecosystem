import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

const missing = DEither.unwrapOtherwise(DEither.left("missing"), () => "fallback");
//    ^?



const saved = DCommon.pipe(
	DEither.success("saved"),
	DEither.unwrapOtherwise(() => "fallback"),
);
