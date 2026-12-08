export type Notification = (
	| {
		email: { address: string };
		message: string;
	}
	| {
		sms: { number: string };
		message: string;
	}
	| {
		log: { category: string };
		message: string;
	}
);
