import * as DPattern from "@duplojs-v1/lang/pattern";

declare const status: "queued" | "sent" | "cancelled" | "failed";

const message = DPattern.matchWithStringOtherwise(
	status,
	{
		sent: (value) => {
			void value;
			//   ^?
			return "Delivered" as const;
		},
	},
	(remaining) => {
		void remaining;
		//   ^?
		return `Not delivered: ${remaining}` as const;
	},
);
void message;
//   ^?
