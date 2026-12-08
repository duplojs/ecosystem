import * as DArray from "@duplojs-v1/lang/array";
import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DCommon from "@duplojs-v1/lang/common";

const deliveryDates = [
	DChrono.createDate("2024-06-12"),
	DChrono.createDate("2024-06-03"),
	DChrono.createDate("2024-06-08"),
] as const;

const descending = DCommon.pipe(
	deliveryDates,
	DChrono.sortDates("DSC"),
	DArray.map(DChrono.formatDate("YYYY-MM-DD", "UTC")),
);
// ["2024-06-12", "2024-06-08", "2024-06-03"]
