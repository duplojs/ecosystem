import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const codecs = DDataStructure.createCodecs({
	number: DDataStructure.codecsString.definition.number,
	boolean: DDataStructure.codecsString.definition.boolean,
});
const settings = DDataStructure.object({
	name: DDataStructure.string(),
	retries: DDataStructure.number(),
	enabled: DDataStructure.boolean(),
});

// encode-success: { name: "Sync", retries: "3", enabled: "true" }
const encoded = settings.encode(codecs, {
	name: "Sync",
	retries: 3,
	enabled: true,
});
void encoded;
//   ^?
// decode-success: { name: "Sync", retries: 3, enabled: true }
const decoded = settings.decode(codecs, {
	name: "Sync",
	retries: "3",
	enabled: "true",
});
void decoded;
//   ^?
