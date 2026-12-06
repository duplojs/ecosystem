import * as DNumber from "@duplojs-v1/lang/number";

declare const measurement: number;

if (DNumber.betweenThanOrEqual(measurement, 10, 100)) {
	const checked = measurement;
	//    ^?
}

const atBoundary = DNumber.betweenThanOrEqual(10, 10, 100);
// true: the boundary is included.
