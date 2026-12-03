import * as DArray from "@duplojs-v1/lang/array";

const steps = ["prepare", "draft", "review", "publish"];

const shortenedSteps = DArray.spliceDelete(steps, 1, 2);
// ["prepare", "publish"]
