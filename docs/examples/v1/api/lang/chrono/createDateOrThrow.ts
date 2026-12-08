import * as DChrono from "@duplojs-v1/lang/chrono";

const start = DChrono.createDateOrThrow("date1609459200000+");
// January 1, 2021 at 00:00 UTC

// DChrono.createDateOrThrow(Number.NaN) throws CreateTheDateError.
