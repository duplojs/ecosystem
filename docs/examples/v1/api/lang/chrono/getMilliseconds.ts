import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2021-01-15", {
	hour: "12",
	minute: "34",
	second: "56",
	millisecond: "789",
});

// 789
DChrono.getMilliseconds(date);
