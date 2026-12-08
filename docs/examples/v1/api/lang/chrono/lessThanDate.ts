import * as DArray from "@duplojs-v1/lang/array";
import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DCommon from "@duplojs-v1/lang/common";

const registrationDeadline = DChrono.createDate("2024-06-15");
const registrations = [
	DChrono.createDate("2024-06-13"),
	DChrono.createDate("2024-06-15"),
	DChrono.createDate("2024-06-16"),
];

const acceptedDates = DCommon.pipe(
	registrations,
	DArray.filter(DChrono.lessThanDate(registrationDeadline)),
	DArray.map(DChrono.toDateISOString),
);
// ["2024-06-13T00:00:00.000Z"]
