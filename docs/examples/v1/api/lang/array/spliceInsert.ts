import * as DArray from "@duplojs-v1/lang/array";

const steps = ["prepare", "publish"];

const updatedSteps = DArray.spliceInsert(steps, 1, ["review", "approve"]);
// ["prepare", "review", "approve", "publish"]
