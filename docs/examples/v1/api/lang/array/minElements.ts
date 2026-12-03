import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

declare const values: readonly string[];
declare const minimum: number;

if (DArray.minElements(values, 2)) {
	const first = DArray.first(values);
	//    ^?
	const length = DArray.length(values);
	//    ^?

	const bounded = DCommon.pipe(
		values,
		DCommon.when(
			DArray.maxElements(2),
			DArray.length,
		),
	);
	void bounded;
	//    ^?
}

if (DArray.minElements(values, minimum)) {
	const first = DArray.first(values);
	//    ^?
}
