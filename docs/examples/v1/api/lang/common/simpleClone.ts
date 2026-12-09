import * as DCommon from "@duplojs-v1/lang/common";

const original = {
	settings: { theme: "light" },
	createdAt: new Date("2025-01-01T00:00:00Z"),
};
const copy = DCommon.simpleClone(original);

copy.settings.theme = "dark";
copy.createdAt.setUTCFullYear(2030);

// "light"
void original.settings.theme;
// 2030
void original.createdAt.getUTCFullYear();
// true
void (copy.createdAt === original.createdAt);
