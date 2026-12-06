import * as DNumber from "@duplojs-v1/lang/number";

declare const change: (
	| number & DNumber.Negative
	| number & DNumber.GreaterThan<10>
);

if (DNumber.lessThanOrEqual(change, 0)) {
	void change;
	//   ^?
} else {
	void change;
	//   ^?
}
