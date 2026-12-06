import * as DNumber from "@duplojs-v1/lang/number";

declare const duration: (
	| number & DNumber.GreaterThan<60>
	| number & DNumber.LessThan<30>
	| number & DNumber.GreaterThanOrEqual<20> & DNumber.LessThanOrEqual<90>
);

if (DNumber.lessThanOrEqual(duration, 60)) {
	void duration;
	//   ^?

	if (DNumber.greaterThanOrEqual(duration, 30)) {
		void duration;
		//   ^?
	}
} else {
	void duration;
	//   ^?
}
