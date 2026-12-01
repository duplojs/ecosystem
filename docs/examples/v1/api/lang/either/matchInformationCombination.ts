import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

type Combination = readonly [
	DEither.Success<42> | DEither.Error<"message">,
	DEither.Right<"found", 1> | DEither.Left<"missing", undefined>,
];

declare const combination: Combination;
const direct = DEither.matchInformationCombination(combination, {
	"success/found": (values) => {
		const extracted = values;
		//    ^?


		return extracted;
	},
	"success/missing": (values) => values,
	"error/found": (values) => values,
	"error/missing": (values) => values,
});
// Direct and curried forms can be used in the same way.
const piped = DCommon.pipe(
	combination,
	DEither.matchInformationCombination({
		"success/found": (values) => values,
		"success/missing": (values) => values,
		"error/found": (values) => values,
		"error/missing": (values) => values,
	}),
);
