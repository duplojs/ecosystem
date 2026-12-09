// @filename: examples/v1/api/lang/modeling/flag/index.ts
// ---cut---
import * as DEither from "@duplojs-v1/lang/either";
import * as DModeling from "@duplojs-v1/lang/modeling";
import * as DNumber from "@duplojs-v1/lang/number";
import type { User } from "./user";

const Major = DModeling.createFlag<
	"Major",
	number & DNumber.GreaterThanOrEqual<18>,
	typeof User.Entity
>("Major");
type Major = DModeling.GetFlag<typeof Major>;

function isMajor(user: User.Entity) {
	if (DNumber.greaterThanOrEqual(user.age, 18)) {
		return DEither.right("major", Major.append(user, user.age));
	}

	return DEither.left("underage", user);
}

function drinkAlcohol(user: User.Entity & Major) {
	return `Allowed at age ${Major.getPayload(user)}`;
}

declare const user: User.Entity;

const result = isMajor(user);

if (DEither.isRight(result)) {
	const majorUser = DEither.unwrapRight(result);
	//    ^?

	drinkAlcohol(majorUser);
}
