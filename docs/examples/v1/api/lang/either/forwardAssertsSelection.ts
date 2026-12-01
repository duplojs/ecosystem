import * as DEither from "@duplojs-v1/lang/either";

declare const result: DEither.Success<"saved"> | DEither.Left<"missing", Error>;

const selected = DEither.forwardAssertsSelection(result, {
	success: true,
	missing: false,
});
void selected;
//    ^?



// A missing result throws ForwardAssertsSelectionError.
