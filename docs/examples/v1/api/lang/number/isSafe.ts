import * as DNumber from "@duplojs-v1/lang/number";

declare const measurement: number;
declare function storeMeasurement(value: number & DNumber.Safe): void;

// @ts-expect-error A plain number does not prove the required property.
storeMeasurement(measurement);

if (DNumber.isSafe(measurement)) {
	void measurement;
	//   ^?

	storeMeasurement(measurement);
}
