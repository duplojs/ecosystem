import * as DChrono from "@duplojs-v1/lang/chrono";

const localTime = DChrono.createDate("2026-09-30", { hour: "09" });
const meeting = DChrono.createDate({
	value: localTime,
	timezone: "Europe/Paris",
});
// Right<"date-created", TheDate>: September 30, 2026 at 07:00 UTC
