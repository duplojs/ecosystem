import * as DEither from "@duplojs-v1/lang/either";

declare const result: (
	| DEither.Success<"saved">
	| DEither.Left<"missing", Error>
	| DEither.Fail
);

if (DEither.hasInformation(result, ["missing", "fail"])) {
	void result;
	//    ^?


} else {
	const saved = DEither.unwrapRight(result);
	//    ^?


}
