import * as DEither from "@duplojs-v1/lang/either";

declare const result: (
	| DEither.Success<"saved">
	| DEither.Left<"missing", Error>
	| DEither.Fail
);

if (DEither.isSelected(result, {
	success: true,
	missing: true,
	fail: false,
})) {
	void result;
	//    ^?



} else {
	void result;
	//    ^?


}
