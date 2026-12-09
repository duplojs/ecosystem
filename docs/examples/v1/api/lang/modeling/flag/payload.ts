// @filename: examples/v1/api/lang/modeling/flag/payload.ts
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

declare const candidate: User.Entity | (User.Entity & Major);

if (Major.has(candidate)) {
	const verifiedAge = Major.getPayload(candidate);
	//    ^?

	// verifiedAge is the age recorded when the flag was added.
}
