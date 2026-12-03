import * as DArray from "@duplojs-v1/lang/array";

const schedule = ["work", "break", "meeting", "work"];

const updatedSchedule = DArray.copyWithin(schedule, 2, 0, 2);
// ["work", "break", "work", "break"]
