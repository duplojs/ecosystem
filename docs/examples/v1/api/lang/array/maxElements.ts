import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

declare const values: readonly string[];
declare const maximum: number;

if (DArray.maxElements(values, 3)) {
	const length = DArray.length(values);
	//    ^?

	const bounded = DCommon.pipe(
		values,
		DCommon.when(
			DArray.minElements(2),
			DArray.length,
		),
	);
	void bounded;
	//    ^?
}

if (DArray.maxElements(values, maximum)) {
	const length = DArray.length(values);
	//    ^?
}
