// @filename: examples/v1/api/lang/modeling/flag/composition.ts
// ---cut---
import * as DCommon from "@duplojs-v1/lang/common";
import * as DModeling from "@duplojs-v1/lang/modeling";
import * as DNumber from "@duplojs-v1/lang/number";
import type { User } from "./user";

const Major = DModeling.createFlag<
	"Major",
	number & DNumber.GreaterThanOrEqual<18>,
	typeof User.Entity
>("Major");
type Major = DModeling.GetFlag<typeof Major>;

const CanBorrow = DModeling.createFlag<
	"CanBorrow",
	undefined,
	typeof User.Entity
>("CanBorrow");
type CanBorrow = DModeling.GetFlag<typeof CanBorrow>;

declare function borrowRestrictedBook(user: User.Entity & Major & CanBorrow): void;

declare const user: User.Entity;

if (DNumber.greaterThanOrEqual(user.age, 18) && user.loans < 5) {
	const qualified = DCommon.pipe(
		user,
		Major.append(user.age),
		CanBorrow.append(undefined),
	);

	void qualified;
	//   ^?

	borrowRestrictedBook(qualified);
}
