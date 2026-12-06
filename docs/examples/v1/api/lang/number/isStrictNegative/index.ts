import * as DNumber from "@duplojs-v1/lang/number";

declare const change: number;
declare function recordDecrease(value: number & DNumber.Negative): void;

// @ts-expect-error A plain number does not prove the required property.
recordDecrease(change);

if (DNumber.isStrictNegative(change)) {
	void change;
	//   ^?

	recordDecrease(change);
}
