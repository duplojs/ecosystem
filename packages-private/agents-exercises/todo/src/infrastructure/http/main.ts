import { createHub, routeStore } from "@duplojs/http";

const hub = createHub({
	environment: "DEV",
})
	.register(routeStore.getAll());
