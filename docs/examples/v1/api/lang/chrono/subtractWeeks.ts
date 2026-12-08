import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-01-08");
const result = DChrono.subtractWeeks(date, 2);

// "2023-12-25T00:00:00.000Z"
DChrono.toDateISOString(result);
