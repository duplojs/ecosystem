import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

const stages = ["draft", "review", "published"] as const;
const finalStage = DArray.last(stages);
//    ^?
// Result: "published".

declare const events: readonly string[];
const latestEvent = DArray.last(events);
//    ^?

if (DArray.minElements(events, 1)) {
	const guaranteedEvent = DArray.last(events);
	//    ^?
}

const lastShortStage = DCommon.pipe(
	stages,
	DArray.filter((stage) => stage.length < 6),
	DArray.last,
);
// Result: "draft".
