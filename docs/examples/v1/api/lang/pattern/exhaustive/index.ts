import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";

type Status = "pending" | "ready" | "failed";
declare const status: Status;

const label = DCommon.pipe(
	status,
	DPattern.match("pending", () => "Waiting"),
	DPattern.match("ready", () => "Available"),
	DPattern.match("failed", () => "Unavailable"),
	DPattern.exhaustive,
);
void label;
//   ^?
