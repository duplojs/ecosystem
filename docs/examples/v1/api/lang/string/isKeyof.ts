import * as DString from "@duplojs-v1/lang/string";

const labels = {
	draft: "Draft",
	published: "Published",
};
declare const key: string;

if (DString.isKeyof(key, labels)) {
	void key;
	//    ^?

	const label = labels[key];
	//    ^?
}
