import * as DString from "@duplojs/lang/string";
import { type JsonCodecs } from "@core/jsonCodec";
import { bodyOptionsHeaderKey, jsonCodecsBodyOptionRegExp } from "@core/bodyOptions";

export function getBody(response: Response, jsonCodecs: JsonCodecs): Promise<unknown> {
	const responseContentType = response.headers.get("content-type") ?? undefined;
	const contentDisposition = response.headers.get("content-disposition") ?? "";

	if (!responseContentType || DString.test(contentDisposition, /^attachment(?:\s*;|\s*$)/i)) {
		return Promise.resolve(undefined);
	} else if (responseContentType.includes("json")) {
		return DString.test(response.headers.get(bodyOptionsHeaderKey) ?? "", jsonCodecsBodyOptionRegExp)
			? response.text().then(jsonCodecs.jsonParse)
			: response.json();
	} else if (responseContentType.includes("text")) {
		return response.text();
	} else {
		return Promise.resolve(undefined);
	}
}
