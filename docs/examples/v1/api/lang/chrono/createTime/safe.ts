// @errors: 2345
import * as DChrono from "@duplojs-v1/lang/chrono";

const delay = DChrono.createTime(30, "second");
// delay: 30 seconds

// @ts-expect-error This literal exceeds the supported number of hours.
DChrono.createTime(2_501_999_793, "hour");

declare const minutes: number;
// @ts-expect-error A number from runtime is not a checked literal.
DChrono.createTime(minutes, "minute");
