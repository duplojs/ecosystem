import * as DArray from "@duplojs-v1/lang/array";
import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DCommon from "@duplojs-v1/lang/common";

const requestedDate = DChrono.createDate("2024-06-10");
const bookingOpens = DChrono.createDate("2024-06-09");
const availableDates = [
	DChrono.createDate("2024-06-08"),
	DChrono.createDate("2024-06-09"),
	DChrono.createDate("2024-06-11"),
];

const nextAppointment = DCommon.pipe(
	availableDates,
	DArray.filter(DChrono.greaterThanOrEqualDate(bookingOpens)),
	DChrono.closestTo(requestedDate, { tieBreaker: "favorFuture" }),
);

if (nextAppointment) {
	// "2024-06-11"
	DChrono.formatDate(nextAppointment, "YYYY-MM-DD", "UTC");
}
