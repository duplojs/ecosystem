import * as DEither from "@duplojs-v1/lang/either";

declare const result: DEither.Success<"saved"> | DEither.Left<"missing", Error>;

if (DEither.isRight(result)) {
	const value = DEither.unwrapRight(result);
	//    ^?


} else {
	void result;
	//    ^?


}
