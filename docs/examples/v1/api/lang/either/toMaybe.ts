import * as DEither from "@duplojs-v1/lang/either";

const users = [{
	id: 1,
	name: "Alice",
}];
const user = DEither.toMaybe(users.find((item) => item.id === 1));

const missing = DEither.toMaybe(users.find((item) => item.id === 2));

const existing = DEither.success("already loaded");
const unchanged = DEither.toMaybe(existing);
// user is Some containing Alice, missing is None, unchanged is existing.
