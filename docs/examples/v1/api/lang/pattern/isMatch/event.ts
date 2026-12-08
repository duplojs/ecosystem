export type Event = (
	| {
		payment: {
			amount: number;
			currency: string;
		};
		id: string;
	}
	| {
		refund: { amount: number };
		id: string;
	}
);
