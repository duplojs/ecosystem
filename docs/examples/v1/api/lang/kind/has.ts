import * as DKind from "@duplojs-v1/lang/kind";
import * as DEither from "@duplojs-v1/lang/either";

declare const result: DEither.Right<"saved", number> | DEither.Left<"invalid", string>;

if (DKind.has(result, [DEither.rightKind])) {
	void result;
	//   ^?
	const savedId = DEither.valueKind.getValue(result);
	//    ^?
}
