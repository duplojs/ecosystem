import * as DNumber from "@duplojs-v1/lang/number";

declare const balance: number;
declare function recordDebt(value: number & DNumber.Negative): void;

// @ts-expect-error A plain number does not prove the required property.
recordDebt(balance);

if (DNumber.isNegative(balance)) {
	void balance;
	//   ^?

	recordDebt(balance);
}
