import * as DChrono from "@duplojs-v1/lang/chrono";

const start = DChrono.createDate("2026-01-01");
const appointment = DChrono.createDate({
	value: start,
	year: 2027,
	month: 8,
	day: 15,
	hour: 9,
	minute: 30,
});
// Right<"date-created", TheDate>, if the resulting timestamp is valid
// Month 8 is September. The component setters use the environment's local timezone.
