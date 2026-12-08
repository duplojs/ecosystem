import * as DArray from "@duplojs-v1/lang/array";
import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DCommon from "@duplojs-v1/lang/common";

const bookingOpens = DChrono.createDate("2024-06-10");
const bookingCloses = DChrono.createDate("2024-06-20");
const requestedDates = [
	DChrono.createDate("2024-06-10"),
	DChrono.createDate("2024-06-15"),
	DChrono.createDate("2024-06-20"),
	DChrono.createDate("2024-06-25"),
];

const acceptedDates = DCommon.pipe(
	requestedDates,
	DArray.filter(DChrono.betweenThanDate(bookingOpens, bookingCloses)),
	DArray.map(DChrono.formatDate("YYYY-MM-DD", "UTC")),
);
// ["2024-06-15"]: both boundaries and the date outside are excluded.
