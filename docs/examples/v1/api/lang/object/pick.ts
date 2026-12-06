import * as DObject from "@duplojs-v1/lang/object";
import * as DCommon from "@duplojs-v1/lang/common";

const account = {
	id: 42,
	name: "Ada",
	email: "ada@example.com",
	active: true,
};

const publicProfile = DObject.pick(account, ["id", "name"]);
//    ^?
// { id: 42, name: "Ada" }

const contact = DCommon.pipe(
	account,
	DObject.pick({
		name: true,
		email: true,
		active: false,
	}),
);
// { name: "Ada", email: "ada@example.com" }
