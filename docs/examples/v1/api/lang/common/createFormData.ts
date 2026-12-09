import * as DCommon from "@duplojs-v1/lang/common";

const values = {
	name: "Ada",
	active: true,
	profile: { tags: ["author", "editor"] },
	avatar: new File(["avatar"], "avatar.txt", { type: "text/plain" }),
};
const form = DCommon.createFormData(values);
//    ^?

// "Ada"
void form.get("name");
// "true"
void form.get("active");
// "author"
void form.get("profile/*\\tags/*\\[0]");
// File
void form.get("avatar");
// true
void (form.inputValues === values);
