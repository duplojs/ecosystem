import * as DCommon from "@duplojs-v1/lang/common";

const status = DCommon.pipe(
	"ready" as "ready" | "pending",
	DCommon.whenElse(
		DCommon.equal("ready"),
		DCommon.justReturn("done"),
		DCommon.forward,
	),
);
// "done"
