import * as DObject from "@duplojs-v1/lang/object";

declare const headers: Record<string, string>;

if (DObject.hasKeys(headers, ["authorization", "content-type"])) {
	const authorization = headers.authorization;
	//    ^?
	const contentType = headers["content-type"];
	//    ^?
	const unknownKey = headers.unknownKey;
	//    ^?
}
