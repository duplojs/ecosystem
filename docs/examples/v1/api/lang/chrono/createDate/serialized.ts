import * as DChrono from "@duplojs-v1/lang/chrono";

const original = DChrono.createDate("2021-01-01");
const serialized = DChrono.serialize(original);
// serialized: "date1609459200000+"

const restored = DChrono.createDate(serialized);
// Right<"date-created", TheDate>: January 1, 2021 at 00:00 UTC
