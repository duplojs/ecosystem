import * as DKind from "@duplojs-v1/lang/kind";
import * as DEither from "@duplojs-v1/lang/either";

declare const input: DEither.Right<"saved", number> | DEither.Left<"invalid", string> | { pending: true };

if (DKind.hasSome(input, [DEither.rightKind, DEither.leftKind])) {
	void input;
	//   ^?
	const information = DEither.informationKind.getValue(input);
	//    ^?
}
