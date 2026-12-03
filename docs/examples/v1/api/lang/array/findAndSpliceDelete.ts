import * as DArray from "@duplojs-v1/lang/array";

const steps = ["prepare", "draft", "review", "publish"];

const shortenedSteps = DArray.findAndSpliceDelete(
	steps,
	(step) => step === "draft",
	2,
);
// ["prepare", "publish"]

const missing = DArray.findAndSpliceDelete(
	steps,
	(step) => step === "archive",
	1,
);
// undefined
