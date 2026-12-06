import * as DNumber from "@duplojs-v1/lang/number";

declare const balance: number;
declare function acceptNonNegative(value: number & DNumber.Positive): void;

// @ts-expect-error A plain number does not prove the required property.
acceptNonNegative(balance);

if (DNumber.isPositive(balance)) {
	void balance;
	//   ^?

	acceptNonNegative(balance);
}
