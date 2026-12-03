import * as DArray from "@duplojs-v1/lang/array";

const tasks = [
	{
		title: "Review the changes",
		completed: true,
	},
	{
		title: "Publish the release",
		completed: false,
	},
];

if (DArray.some(tasks, (task) => !task.completed)) {
	// There are tasks left to complete.
}
