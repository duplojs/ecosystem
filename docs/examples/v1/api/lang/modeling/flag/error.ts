// @filename: examples/v1/api/lang/modeling/flag/error.ts
// @errors: 2345
// ---cut---
import * as DModeling from "@duplojs-v1/lang/modeling";
import type * as DNumber from "@duplojs-v1/lang/number";
import type { User } from "./user";

const Major = DModeling.createFlag<
	"Major",
	number & DNumber.GreaterThanOrEqual<18>,
	typeof User.Entity
>("Major");
type Major = DModeling.GetFlag<typeof Major>;

declare function drinkAlcohol(user: User.Entity & Major): void;

declare const user: User.Entity;

// @ts-expect-error The user's age has not been verified.
drinkAlcohol(user);
