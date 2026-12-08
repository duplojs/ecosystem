// @errors: 2769
import * as DChrono from "@duplojs-v1/lang/chrono";

const opening = DChrono.createDate("2024-02-29", {
	hour: "09",
	minute: "30",
});
// February 29, 2024 at 09:30 UTC

// @ts-expect-error Error: 2023 is not a leap year.
DChrono.createDate("2023-02-29");

// @ts-expect-error Error: April has only 30 days.
DChrono.createDate("2026-04-31");
