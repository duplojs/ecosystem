import * as DCommon from "@duplojs-v1/lang/common";
import * as DNumber from "@duplojs-v1/lang/number";

declare const change: (
	| number & DNumber.StrictPositive
	| number & DNumber.Negative
);

const result = DCommon.pipe(
	change,
	DCommon.when(
		DNumber.greaterThan(0),
		(value) => {
			void value;
			//   ^?

			return `Increase: ${value}`;
		},
	),
);
