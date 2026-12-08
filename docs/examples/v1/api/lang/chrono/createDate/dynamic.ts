import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DEither from "@duplojs-v1/lang/either";

const valid = DChrono.createDate(1_609_459_200_000);
// Right<"date-created", TheDate>: January 1, 2021 at 00:00 UTC

const invalid = DChrono.createDate(Number.NaN);
// Left<"date-created-error", null>

if (DEither.isLeft(invalid)) {
	void invalid;
	//    ^?
}
