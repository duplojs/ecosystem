import * as DPattern from "@duplojs-v1/lang/pattern";

declare const status: "queued" | "sent" | "cancelled";

const message = DPattern.matchWithString(
	status,
	{
		queued: (value) => {
			void value;
			//   ^?
			return "Waiting for delivery" as const;
		},
		sent: () => "Delivered" as const,
		cancelled: () => "Delivery cancelled" as const,
	},
);
void message;
//   ^?
