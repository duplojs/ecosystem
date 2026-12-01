import * as DEither from "@duplojs-v1/lang/either";

declare const result: DEither.Success<string> | DEither.Left<"missing", number>;

const adapted = DEither.rewriteInformation(
	result,
	{ success: "stored" },
);
void adapted;
//      ^?
