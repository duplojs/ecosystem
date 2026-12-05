import * as DString from "@duplojs-v1/lang/string";

const statuses = ["draft", "published"] as const;
declare const status: string;

if (DString.isIn(status, statuses)) {
	const accepted = status;
	//    ^?
}
