import * as DNumber from "@duplojs-v1/lang/number";

declare const measurement: number;

if (DNumber.lessThan(measurement, 100)) {
	const checked = measurement;
	//    ^?
}

const atBoundary = DNumber.lessThan(100, 100);
// false: the boundary is excluded.
