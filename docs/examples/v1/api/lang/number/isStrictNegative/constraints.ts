import * as DNumber from "@duplojs-v1/lang/number";

declare const change: (
	| number & DNumber.StrictNegative
	| number & DNumber.Positive
);

if (DNumber.lessThan(change, 0)) {
	void change;
	//   ^?
} else {
	void change;
	//   ^?
}
