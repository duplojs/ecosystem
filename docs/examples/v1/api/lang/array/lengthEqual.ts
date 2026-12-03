import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

declare const values: readonly string[];
declare const expected: number;

if (DArray.minElements(values, 1) && DArray.maxElements(values, 3)) {
	const result = DCommon.pipe(
		values,
		DCommon.when(
			DArray.lengthEqual(2),
			(array) => {
				const length = DArray.length(array);
				//    ^?
				return DArray.first(array);
			},
		),
	);
	void result;
	//    ^?
}

if (DArray.lengthEqual(values, expected)) {
	const first = DArray.first(values);
	//    ^?
}
