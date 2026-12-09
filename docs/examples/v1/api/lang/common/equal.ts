import * as DCommon from "@duplojs-v1/lang/common";

declare const status: "ready" | "queued" | "failed";

if (DCommon.equal(status, ["ready", "queued"])) {
	const pending = status;
	//    ^?
}
