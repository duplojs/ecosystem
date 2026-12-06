import * as DNumber from "@duplojs-v1/lang/number";

declare const pressure: (
	| number & DNumber.LessThanOrEqual<10>
	| number & DNumber.GreaterThanOrEqual<30>
	| number & DNumber.GreaterThan<10> & DNumber.LessThan<30>
	| number & DNumber.GreaterThanOrEqual<5> & DNumber.LessThanOrEqual<25>
);

if (DNumber.betweenThan(pressure, 10, 30)) {
	void pressure;
	//   ^?
} else {
	void pressure;
	//   ^?
}
