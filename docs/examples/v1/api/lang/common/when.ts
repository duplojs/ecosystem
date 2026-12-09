import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

declare const input: string | number;

const result = DCommon.pipe(
	input,
	DCommon.when(
		DCommon.isType("string"),
		(value) => {
			const text = value;
			//    ^?
			return DString.toUpperCase(text);
		},
	),
);
void result;
//    ^?

function formatValue(value: string | number) {
	return DCommon.when(
		value,
		DCommon.isType("string"),
		DString.toUpperCase,
	);
}

// "ADA"
formatValue("Ada");
// 42, unchanged
formatValue(42);
