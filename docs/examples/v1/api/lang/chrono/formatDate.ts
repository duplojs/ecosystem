import * as DChrono from "@duplojs-v1/lang/chrono";

const date = DChrono.createDate("2021-01-15", { hour: "12" });

DChrono.formatDate(date, "DD/MM/YYYY HH:mm", "Europe/Paris");
// "15/01/2021 13:00"

DChrono.formatDate(date, "YYYY-MM-DD HH:mm ZZ", "UTC");
// "2021-01-15 12:00 UTC"
