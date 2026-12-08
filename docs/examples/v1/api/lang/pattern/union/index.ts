// @filename: examples/v1/api/lang/pattern/union/index.ts
// ---cut---
import * as DPattern from "@duplojs-v1/lang/pattern";
import type { Notification } from "./notification";

declare const notification: Notification;

const destination = DPattern.match(notification)
	.with(
		DPattern.union({ email: {} }, { sms: {} }),
		(value) => {
			void value;
			//   ^?
			return `Send: ${value.message}`;
		},
	)
	.otherwise((value) => {
		void value;
		//   ^?
		return `Log: ${value.log.category}`;
	});
