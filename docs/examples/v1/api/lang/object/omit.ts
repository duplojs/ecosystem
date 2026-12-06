import * as DObject from "@duplojs-v1/lang/object";
import * as DCommon from "@duplojs-v1/lang/common";

const account = {
	id: 42,
	name: "Ada",
	passwordHash: "hash",
	internalNote: "reviewed",
};

const publicAccount = DObject.omit(account, ["passwordHash", "internalNote"]);
//    ^?
// { id: 42, name: "Ada" }

const withoutHash = DCommon.pipe(
	account,
	DObject.omit({
		passwordHash: true,
		internalNote: false,
	}),
);
// { id: 42, name: "Ada", internalNote: "reviewed" }
