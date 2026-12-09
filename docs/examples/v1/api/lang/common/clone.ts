import * as DCommon from "@duplojs-v1/lang/common";

const original = {
	profile: { name: "Ada" },
	tags: ["author"],
};
const copy = DCommon.clone(original);

copy.profile.name = "Grace";
copy.tags.push("editor");

// "Ada"
void original.profile.name;
// ["author"]
void original.tags;
// { profile: { name: "Grace" }, tags: ["author", "editor"] }
void copy;
