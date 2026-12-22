import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";

export function findUserByEmail(email: string) {
	if (DCommon.equal(email, "")) {
		return DEither.error(new Error("Email is required"));
	}

	const user = {
		id: 1,
		email: "jane@duplo.dev",
	};
	return DCommon.equal(email, user.email)
		? DEither.result("user.found", user)
		: DEither.left("user.notfound", email);
}
