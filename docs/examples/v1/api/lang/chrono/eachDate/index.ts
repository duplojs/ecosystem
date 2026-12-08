import * as DArray from "@duplojs-v1/lang/array";
import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DGenerator from "@duplojs-v1/lang/generator";

const start = DChrono.createDate("2024-06-03");
const end = DChrono.createDate("2024-06-05");

const calendarLabels = DCommon.pipe(
	DChrono.eachDate(
		{
			start,
			end,
		},
		"day",
	),
	DGenerator.map(DChrono.formatDate("DD/MM/YYYY", "UTC")),
	DArray.from,
);
// ["03/06/2024", "04/06/2024", "05/06/2024"]
