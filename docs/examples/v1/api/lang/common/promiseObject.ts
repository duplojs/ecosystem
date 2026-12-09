import * as DCommon from "@duplojs-v1/lang/common";

const profile = await DCommon.promiseObject({
	name: Promise.resolve("Ada"),
	score: Promise.resolve(42),
	active: true,
});

void profile;
//   ^?

// profile: { name: "Ada", score: 42, active: true }
