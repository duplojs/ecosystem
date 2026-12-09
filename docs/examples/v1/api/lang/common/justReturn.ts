import * as DCommon from "@duplojs-v1/lang/common";

const status = DCommon.pipe(
	"ready" as "ready" | "pending",
	DCommon.when(
		DCommon.equal("ready"),
		DCommon.justReturn("done"),
	),
);
// "done" (or "pending" for a pending input)
void status;
//    ^?
