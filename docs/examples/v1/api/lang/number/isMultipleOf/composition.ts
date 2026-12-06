import * as DCommon from "@duplojs-v1/lang/common";
import * as DNumber from "@duplojs-v1/lang/number";

declare const quantity: number;

const packsOrQuantity = DCommon.pipe(
	quantity,
	DCommon.when(
		DNumber.isMultipleOf(6),
		(value) => value / 6,
	),
);
