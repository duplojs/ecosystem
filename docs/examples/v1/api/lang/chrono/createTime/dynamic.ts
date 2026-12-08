import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DEither from "@duplojs-v1/lang/either";

const valid = DChrono.createTime(90_000);
// Right<"time-created", TheTime>: 90 seconds

const invalid = DChrono.createTime(Number.NaN);
// Left<"time-created-error", null>

if (DEither.isLeft(invalid)) {
	void invalid;
	//    ^?
}
