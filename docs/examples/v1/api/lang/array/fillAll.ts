import * as DArray from "@duplojs-v1/lang/array";

const previousAnswers = ["yes", "no", "yes"];

const resetAnswers = DArray.fillAll(previousAnswers, "pending");
// ["pending", "pending", "pending"]
