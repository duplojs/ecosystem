import * as DNumber from "@duplojs-v1/lang/number";

declare const measurement: number;

if (DNumber.greaterThanOrEqual(measurement, 10)) {
	const checked = measurement;
	//    ^?
}

const atBoundary = DNumber.greaterThanOrEqual(10, 10);
// true: the boundary is included.
