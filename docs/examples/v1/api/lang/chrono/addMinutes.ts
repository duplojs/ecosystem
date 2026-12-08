import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2024-01-01");
const result = DChrono.addMinutes(date, 30);

// "2024-01-01T00:30:00.000Z"
DChrono.toDateISOString(result);
