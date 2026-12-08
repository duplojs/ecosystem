import * as DChrono from "@duplojs-v1/lang/chrono";

const local = DChrono.createDate("2021-01-15", { hour: "09" });
const instant = DChrono.applyTimezone(local, "Europe/Paris");

// "2021-01-15T08:00:00.000Z"
DChrono.toDateISOString(instant);
DChrono.formatDate(instant, "HH:mm ZZ", "Europe/Paris");
// "09:00 Europe/Paris"
