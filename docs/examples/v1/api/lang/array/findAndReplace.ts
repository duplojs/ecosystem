import * as DArray from "@duplojs-v1/lang/array";

const tasks = ["draft", "review", "review", "publish"];

const updatedTasks = DArray.findAndReplace(
	tasks,
	(task) => task === "review",
	"approve",
);
// ["draft", "approve", "review", "publish"]

void updatedTasks;
//   ^?

const missing = DArray.findAndReplace(
	tasks,
	(task) => task === "archive",
	"done",
);
// undefined
