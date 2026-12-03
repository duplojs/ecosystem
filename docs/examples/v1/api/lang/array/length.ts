import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

const tasks = ["review", "publish"];
const taskCount = DArray.length(tasks);
//    ^?
// Result: 2.

const coordinates = [10, 20] as const;
const coordinateCount = DArray.length(coordinates);
//    ^?
// Result: 2.

declare const attendees: readonly string[];
if (DArray.maxElements(attendees, 5)) {
	const attendeeCount = DArray.length(attendees);
	//    ^?
}

const remainingCount = DCommon.pipe(
	tasks,
	DArray.filter((task) => task !== "review"),
	DArray.length,
);
// Result: 1.
