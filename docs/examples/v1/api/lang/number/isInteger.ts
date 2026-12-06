import * as DNumber from "@duplojs-v1/lang/number";

declare const count: number;
declare function reserveSeats(value: number & DNumber.Integer): void;

// @ts-expect-error A plain number does not prove the required property.
reserveSeats(count);

if (DNumber.isInteger(count)) {
	void count;
	//   ^?

	reserveSeats(count);
}
