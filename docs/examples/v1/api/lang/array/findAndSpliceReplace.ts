import * as DArray from "@duplojs-v1/lang/array";

const steps = ["prepare", "draft", "review", "publish"];

const updatedSteps = DArray.findAndSpliceReplace(
	steps,
	(step) => step === "draft",
	["write", "approve"],
);
// ["prepare", "write", "approve", "publish"]

const missing = DArray.findAndSpliceReplace(
	steps,
	(step) => step === "archive",
	["check"],
);
// undefined
