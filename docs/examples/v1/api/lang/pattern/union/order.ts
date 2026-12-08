export type Order = (
	| {
		shipping: {
			status: "ready" | "delayed";
			trackingId: string;
		};
	}
	| {
		shipping: {
			status: "cancelled";
			reason: string;
		};
	}
);
