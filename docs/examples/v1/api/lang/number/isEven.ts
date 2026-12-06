import * as DNumber from "@duplojs-v1/lang/number";

declare const count: number;
declare function arrangePairs(value: number & DNumber.Even): void;

// @ts-expect-error A plain number does not prove the required property.
arrangePairs(count);

if (DNumber.isEven(count)) {
	void count;
	//   ^?

	arrangePairs(count);
}
