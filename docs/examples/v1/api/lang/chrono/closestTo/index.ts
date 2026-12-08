import * as DChrono from "@duplojs-v1/lang/chrono";

const target = DChrono.createDate("2024-06-10");
const appointments = [
	DChrono.createDate("2024-06-15"),
	DChrono.createDate("2024-06-09"),
	DChrono.createDate("2024-06-12"),
];

const closest = DChrono.closestTo(appointments, target);
//    ^?
if (closest) {
	DChrono.toDateISOString(closest);
	// "2024-06-09T00:00:00.000Z"
}
