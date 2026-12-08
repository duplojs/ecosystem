import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2021-01-15", {
	hour: "12",
	minute: "34",
	second: "56",
	millisecond: "789",
});

// "2021-01-15T12:34:56.000Z"
DChrono.toDateISOString(DChrono.round(date, "second"));
// "2021-01-15T12:34:00.000Z"
DChrono.toDateISOString(DChrono.round(date, "minute"));
// "2021-01-15T12:00:00.000Z"
DChrono.toDateISOString(DChrono.round(date, "hour"));
// "2021-01-01T00:00:00.000Z"
DChrono.toDateISOString(DChrono.round(date, "month"));
// "2021-01-01T00:00:00.000Z"
DChrono.toDateISOString(DChrono.round(date, "year"));
