import * as DChrono from "@duplojs-v1/lang/chrono";

const firstDelivery = DChrono.minDate(<const>[
	DChrono.createDate("2024-06-12"),
	DChrono.createDate("2024-06-03"),
	DChrono.createDate("2024-06-08"),
]);

// "2024-06-03"
DChrono.formatDate(firstDelivery, "YYYY-MM-DD", "UTC");
