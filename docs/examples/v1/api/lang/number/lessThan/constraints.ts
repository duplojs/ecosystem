import * as DNumber from "@duplojs-v1/lang/number";

declare const balance: (
	| number & DNumber.GreaterThanOrEqual<100>
	| number & DNumber.LessThanOrEqual<20>
	| number & DNumber.GreaterThanOrEqual<0> & DNumber.LessThanOrEqual<120>
);

if (DNumber.lessThan(balance, 100)) {
	void balance;
	//   ^?

	if (DNumber.greaterThanOrEqual(balance, 50)) {
		void balance;
		//   ^?
	}
} else {
	void balance;
	//   ^?
}
