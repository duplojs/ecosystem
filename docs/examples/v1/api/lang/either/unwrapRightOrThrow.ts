import * as DEither from "@duplojs-v1/lang/either";

declare const result: DEither.Success<string> | DEither.Left<"missing", null>;

const value = DEither.unwrapRightOrThrow(result);
//    ^?



// A Left throws NotRightError.
