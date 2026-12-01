import * as DEither from "@duplojs-v1/lang/either";

declare const result: (
	| DEither.Right<"available", string>
	| DEither.Right<"reserved", string>
	| DEither.Left<"missing">
);

const selected = DEither.keepAsRightSelection(result, {
	available: true,
	reserved: false,
	missing: true,
});
void selected;
//    ^?
