import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

type Combination = readonly [
	DEither.Success<42> | DEither.Error<"message">,
	DEither.Right<"found", 1> | DEither.Left<"missing", undefined>,
];

declare const combination: Combination;
const direct = DEither.matchInformationCombinationOtherwise(
	combination,
	{
		"success/found": (values) => {
			const extracted = values;
			//    ^?


			return extracted;
		},
	},
	(values) => {
		const remaining = values;
		//    ^?





		return remaining;
	},
);
// Direct and curried forms can be used in the same way.
const piped = DCommon.pipe(
	combination,
	DEither.matchInformationCombinationOtherwise(
		{
			"error/missing": (values) => values,
		},
		(values) => values,
	),
);
