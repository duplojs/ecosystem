import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

declare const reference: string | number;

const label = DCommon.pipe(
	reference,
	DCommon.whenNot(
		DCommon.isType("string"),
		(value) => {
			const numericReference = value;
			//    ^?
			return DString.to(numericReference);
		},
	),
	DString.toUpperCase,
);
void label;
//    ^?

function formatReference(value: string | number) {
	return DCommon.whenNot(
		value,
		DCommon.isType("string"),
		DString.to,
	);
}

// "42"
formatReference(42);
// "ticket", unchanged
formatReference("ticket");
