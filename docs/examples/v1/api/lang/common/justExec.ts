import * as DCommon from "@duplojs-v1/lang/common";

const count = 12;
const category = DCommon.justExec(() => {
	if (count > 10) {
		return "large";
	}
	return "small";
});

const message = DCommon.pipe(
	category,
	(value) => `Size: ${value}`,
);
// "Size: large"
