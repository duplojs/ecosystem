import * as DNumber from "@duplojs-v1/lang/number";

declare const temperature: (
	| number & DNumber.LessThan<0>
	| number & DNumber.GreaterThan<10>
	| number & DNumber.GreaterThanOrEqual<-5> & DNumber.LessThanOrEqual<15>
);

if (DNumber.greaterThanOrEqual(temperature, 10)) {
	void temperature;
	//   ^?

	if (DNumber.lessThanOrEqual(temperature, 10)) {
		void temperature;
		//   ^?
	}
} else {
	void temperature;
	//   ^?
}
