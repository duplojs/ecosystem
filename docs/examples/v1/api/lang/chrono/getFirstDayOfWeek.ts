import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2021-01-15", {
	hour: "12",
	minute: "34",
});
const result = DChrono.getFirstDayOfWeek(date);

// "2021-01-11T00:00:00.000Z"
DChrono.toDateISOString(result);
