import * as DNumber from "@duplojs-v1/lang/number";

declare const humidity: (
	| number & DNumber.LessThan<20>
	| number & DNumber.GreaterThan<80>
	| number & DNumber.GreaterThanOrEqual<30> & DNumber.LessThanOrEqual<70>
	| number & DNumber.GreaterThanOrEqual<10> & DNumber.LessThanOrEqual<50>
);

if (DNumber.betweenThanOrEqual(humidity, 20, 80)) {
	void humidity;
	//   ^?
} else {
	void humidity;
	//   ^?
}
