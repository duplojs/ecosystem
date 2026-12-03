import * as DArray from "@duplojs-v1/lang/array";

const enabledChannels = ["email", "sms"];

const preferences = DArray.reduce(
	enabledChannels,
	DArray.reduceFrom({
		email: false,
		sms: false,
		language: "en",
	}),
	({ element, lastValue, next, nextWithObject }) => {
		if (element === "email") {
			return nextWithObject(
				lastValue,
				{ email: true },
			);
		}

		if (element === "sms") {
			return nextWithObject(
				lastValue,
				{ sms: true },
			);
		}

		return next(lastValue);
	},
);
// { email: true, sms: true, language: "en" }
