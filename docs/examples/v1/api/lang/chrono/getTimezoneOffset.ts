import * as DChrono from "@duplojs-v1/lang/chrono";

const winter = DChrono.createDate("2021-01-15", { hour: "12" });
const summer = DChrono.createDate("2021-07-15", { hour: "12" });

// 3600000
DChrono.getTimezoneOffset(winter, "Europe/Paris");
// 7200000
DChrono.getTimezoneOffset(summer, "Europe/Paris");
// -18000000
DChrono.getTimezoneOffset(winter, "America/New_York");
