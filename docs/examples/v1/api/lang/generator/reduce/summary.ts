import * as DGenerator from "@duplojs-v1/lang/generator";

declare function readEnabledChannels(): Generator<string>;

// The source yields "email", then "sms".
const preferences = DGenerator.reduce(
	readEnabledChannels(),
	DGenerator.reduceFrom({
		email: false,
		sms: false,
		language: "en",
	}),
	({ item, lastValue, next, nextWithObject }) => {
		if (item === "email") {
			return nextWithObject(
				lastValue,
				{ email: true },
			);
		}

		if (item === "sms") {
			return nextWithObject(
				lastValue,
				{ sms: true },
			);
		}

		return next(lastValue);
	},
);
// { email: true, sms: true, language: "en" }
