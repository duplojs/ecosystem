import * as DArray from "@duplojs-v1/lang/array";
import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DGenerator from "@duplojs-v1/lang/generator";

const firstMonth = DChrono.createDate("2024-01-01");
const lastMonth = DChrono.createDate("2024-03-01");
const billingMonths = DCommon.pipe(
	DChrono.eachDate(
		{
			start: firstMonth,
			end: lastMonth,
		},
		"month",
	),
	DGenerator.map(DChrono.formatDate("YYYY-MM", "UTC")),
	DArray.from,
);
// ["2024-01", "2024-02", "2024-03"]

const latestDay = DChrono.createDate("2024-06-05");
const earliestDay = DChrono.createDate("2024-06-03", { hour: "12" });
const previousDays = DCommon.pipe(
	DChrono.eachDate(
		{
			start: latestDay,
			end: earliestDay,
		},
		"day",
	),
	DGenerator.map(DChrono.formatDate("YYYY-MM-DD", "UTC")),
	DArray.from,
);
// ["2024-06-05", "2024-06-04"]
