import * as DNumber from "@duplojs-v1/lang/number";

declare const reading: (
	| number & DNumber.LessThanOrEqual<10>
	| number & DNumber.GreaterThanOrEqual<20>
	| number & DNumber.GreaterThanOrEqual<5> & DNumber.LessThanOrEqual<30>
);

if (DNumber.greaterThan(reading, 10)) {
	void reading;
	//   ^?

	if (DNumber.lessThan(reading, 20)) {
		void reading;
		//   ^?
	}
} else {
	void reading;
	//   ^?
}
