import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

const tasks = ["review", "publish"];
const nextTask = DArray.first(tasks);
//    ^?
// Result: "review".

declare const pendingTasks: readonly string[];
if (DArray.minElements(pendingTasks, 1)) {
	const nextPendingTask = DArray.first(pendingTasks);
	//    ^?
}

const firstUrgentTask = DCommon.pipe(
	tasks,
	DArray.filter((task) => task.startsWith("urgent:")),
	DArray.first,
);
// Result: undefined.
