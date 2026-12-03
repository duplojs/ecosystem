import * as DArray from "@duplojs-v1/lang/array";

const uniqueNames = new Set(["Ada", "Grace", "Linus"]);
const names = DArray.from(uniqueNames);
// ["Ada", "Grace", "Linus"]

const indexedLabels = {
	0: "first",
	1: "second",
	length: 2,
};
const labels = DArray.from(indexedLabels);
// ["first", "second"]

async function *readPages() {
	await Promise.resolve();
	yield "page 1";
	yield "page 2";
}

const pages = DArray.from(readPages());
//    ^?
// Resolves to ["page 1", "page 2"].
