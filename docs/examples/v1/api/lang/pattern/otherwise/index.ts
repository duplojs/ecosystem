import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";

type Status = "pending" | "ready" | "failed" | "cancelled";
declare const status: Status;

const outcome = DCommon.pipe(
	status,
	DPattern.match("ready", () => 200),
	DPattern.match("pending", () => 202),
	DPattern.otherwise((remaining) => {
		void remaining;
		//   ^?
		return `Stopped: ${remaining}`;
	}),
);
void outcome;
//   ^?
