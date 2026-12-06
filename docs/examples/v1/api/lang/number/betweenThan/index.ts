import * as DNumber from "@duplojs-v1/lang/number";

declare const measurement: number;

if (DNumber.betweenThan(measurement, 10, 100)) {
	const checked = measurement;
	//    ^?
}

const atBoundary = DNumber.betweenThan(10, 10, 100);
// false: the boundary is excluded.
