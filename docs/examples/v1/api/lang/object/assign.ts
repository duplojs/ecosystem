import * as DObject from "@duplojs-v1/lang/object";

const source = {
	name: "Ada",
	score: 12,
	profile: { active: true },
};
const result = DObject.assign(
	source,
	{
		score: "pending",
		role: "admin",
	},
);
void result;
//    ^?

// { name: "Ada", score: "pending", profile: { active: true }, role: "admin" }
