import * as DNumber from "@duplojs-v1/lang/number";

declare const balance: (
	| number & DNumber.Positive
	| number & DNumber.LessThan<-10>
);

if (DNumber.greaterThanOrEqual(balance, 0)) {
	void balance;
	//   ^?
} else {
	void balance;
	//   ^?
}
