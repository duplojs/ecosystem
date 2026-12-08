export type Response = (
	| {
		id: string;
		data: {
			downloadUrl: string;
			size: number;
		};
	}
	| {
		id: string;
		error: { message: string };
	}
);
