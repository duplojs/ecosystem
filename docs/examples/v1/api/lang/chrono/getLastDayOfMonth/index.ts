import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2021-01-15", {
	hour: "12",
	minute: "34",
});
const result = DChrono.getLastDayOfMonth(date);

// "2021-01-31T23:59:59.999Z"
DChrono.toDateISOString(result);
