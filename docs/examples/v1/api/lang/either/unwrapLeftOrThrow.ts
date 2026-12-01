import * as DEither from "@duplojs-v1/lang/either";

declare const result: DEither.Left<"invalid", string> | DEither.Success<"saved">;

const reason = DEither.unwrapLeftOrThrow(result);
//    ^?



// A Right throws NotLeftError.
