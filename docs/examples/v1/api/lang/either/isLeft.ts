import * as DEither from "@duplojs-v1/lang/either";

declare const result: DEither.Success<"saved"> | DEither.Left<"missing", Error>;

if (DEither.isLeft(result)) {
	const reason = DEither.unwrapLeft(result);
	//    ^?


} else {
	void result;
	//    ^?


}
