import * as DEither from "@duplojs-v1/lang/either";

const parsed = DEither.safeCallback(
	(): unknown => JSON.parse("{\"name\":\"Alice\"}"),
);

const existing = DEither.safeCallback(() => DEither.left("missing"));
//     ^?



// parsed is a SafeCallbackSuccess, invalid is a SafeCallbackError.
// existing keeps its original Left.
