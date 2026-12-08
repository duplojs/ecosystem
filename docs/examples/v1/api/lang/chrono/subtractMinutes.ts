import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-01-01");
const result = DChrono.subtractMinutes(date, 30);

// "2023-12-31T23:30:00.000Z"
DChrono.toDateISOString(result);
