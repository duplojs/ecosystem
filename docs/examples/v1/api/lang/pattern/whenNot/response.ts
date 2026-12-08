export type Response = (
	| {
		data: {
			id: string;
			name: string;
		};
	}
	| {
		error: { message: string };
	}
);
