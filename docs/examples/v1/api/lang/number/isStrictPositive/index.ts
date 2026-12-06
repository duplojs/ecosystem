import * as DNumber from "@duplojs-v1/lang/number";

declare const duration: number;
declare function startTimer(value: number & DNumber.StrictPositive): void;

// @ts-expect-error A plain number does not prove the required property.
startTimer(duration);

if (DNumber.isStrictPositive(duration)) {
	void duration;
	//   ^?

	startTimer(duration);
}
