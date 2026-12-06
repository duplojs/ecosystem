import * as DNumber from "@duplojs-v1/lang/number";

declare const divisor: number;
declare function divideBy(value: number & DNumber.NotZero): void;

// @ts-expect-error A plain number does not prove the required property.
divideBy(divisor);

if (DNumber.isNotZero(divisor)) {
	void divisor;
	//   ^?

	divideBy(divisor);
}
