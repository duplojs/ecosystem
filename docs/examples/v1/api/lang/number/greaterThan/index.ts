import * as DNumber from "@duplojs-v1/lang/number";

declare const measurement: number;

if (DNumber.greaterThan(measurement, 10)) {
	const checked = measurement;
	//    ^?
}

const atBoundary = DNumber.greaterThan(10, 10);
// false: the boundary is excluded.
