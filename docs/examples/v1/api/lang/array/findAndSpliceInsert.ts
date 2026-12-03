import * as DArray from "@duplojs-v1/lang/array";

const steps = ["prepare", "publish"];

const updatedSteps = DArray.findAndSpliceInsert(
	steps,
	(step) => step === "publish",
	["review"],
);
// ["prepare", "review", "publish"]

const missing = DArray.findAndSpliceInsert(
	steps,
	(step) => step === "archive",
	["check"],
);
// undefined
