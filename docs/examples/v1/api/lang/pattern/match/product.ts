export type Product = (
	| {
		id: string;
		merchant: {
			name: string;
			rating: number;
		};
	}
	| {
		id: string;
		secondHand: {
			condition: "good" | "damaged";
			discount: number;
		};
	}
	| {
		id: string;
		unavailable: { reason: "deleted" | "out-of-stock" };
	}
);
