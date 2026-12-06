import * as DObject from "@duplojs-v1/lang/object";

const settings = {
	profile: {
		name: "Ada",
		preferences: {
			theme: "light",
			language: "en",
		},
	},
	notifications: {
		email: true,
		sms: false,
	},
};

const updated = DObject.deepOverride(
	settings,
	{
		profile: { preferences: { theme: "dark" } },
		notifications: { sms: true },
	},
);

// { profile: { name: "Ada", preferences: { theme: "dark", language: "en" } },
//   notifications: { email: true, sms: true } }
