import * as DCommon from "@duplojs-v1/lang/common";
import * as DNumber from "@duplojs-v1/lang/number";

declare const score: number;

const label = DCommon.pipe(
	score,
	DCommon.when(
		DNumber.betweenThanOrEqual(0, 100),
		(value) => {
			const checked = value;
			//    ^?
			return `Score: ${value}`;
		},
	),
);
void label;
//   ^?
