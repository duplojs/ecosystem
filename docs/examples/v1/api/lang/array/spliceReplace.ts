import * as DArray from "@duplojs-v1/lang/array";

const steps = ["prepare", "draft", "review", "publish"];

const updatedSteps = DArray.spliceReplace(steps, 1, ["write", "approve"]);
// ["prepare", "write", "approve", "publish"]
