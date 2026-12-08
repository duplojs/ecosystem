import * as DArray from "@duplojs-v1/lang/array";
import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DCommon from "@duplojs-v1/lang/common";

const launchDay = DChrono.createDate("2024-06-15");
const reminders = [
	{
		label: "Prepare announcement",
		date: DChrono.createDate("2024-06-14"),
	},
	{
		label: "Publish announcement",
		date: DChrono.createDate("2024-06-15"),
	},
];

const launchReminders = DCommon.pipe(
	reminders,
	DArray.filter((reminder) => DChrono.equalDate(reminder.date, launchDay)),
	DArray.map((reminder) => reminder.label),
);
// ["Publish announcement"]
