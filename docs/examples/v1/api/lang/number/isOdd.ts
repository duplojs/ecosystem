import * as DNumber from "@duplojs-v1/lang/number";

declare const count: number;
declare function arrangeOddGroup(value: number & DNumber.Integer & DNumber.Odd): void;

// @ts-expect-error A plain number does not prove the required property.
arrangeOddGroup(count);

if (DNumber.isInteger(count) && DNumber.isOdd(count)) {
	void count;
	//   ^?

	arrangeOddGroup(count);
}
