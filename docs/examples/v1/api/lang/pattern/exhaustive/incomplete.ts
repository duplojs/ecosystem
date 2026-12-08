// @errors: 2345
import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";

type Status = "pending" | "ready" | "failed";
declare const status: Status;

const partial = DCommon.pipe(
	status,
	DPattern.match("pending", () => "Waiting"),
	DPattern.match("ready", () => "Available"),
);
void partial;
//   ^?

// @ts-expect-error The failed status has not been handled.
const label = DPattern.exhaustive(partial);
