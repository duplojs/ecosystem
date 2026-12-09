import * as DCommon from "@duplojs-v1/lang/common";

const users = [{
	name: "Ada",
	age: 36,
}];
const sameUsers = DCommon.print(users, { columns: ["name"] });
// Displays the name column. sameUsers is the original array.

DCommon.print({ user: { name: "Ada" } }, { depth: 2 });
DCommon.print("Check the input", "warn");
