import * as DNumber from "@duplojs-v1/lang/number";

declare const measurement: number;

if (DNumber.lessThanOrEqual(measurement, 100)) {
	const checked = measurement;
	//    ^?
}

const atBoundary = DNumber.lessThanOrEqual(100, 100);
// true: the boundary is included.
