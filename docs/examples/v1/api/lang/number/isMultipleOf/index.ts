import * as DNumber from "@duplojs-v1/lang/number";

declare const quantity: number;
declare function packBySix(value: number & DNumber.MultipleOf<6>): void;

// @ts-expect-error A plain number does not prove the required property.
packBySix(quantity);

if (DNumber.isMultipleOf(quantity, 6)) {
	void quantity;
	//   ^?

	packBySix(quantity);
}
