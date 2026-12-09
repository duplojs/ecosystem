import * as DCommon from "@duplojs-v1/lang/common";

const result = DCommon.loop<string>(({ count, next, exit }) => {
	if (count === 3) {
		return exit("done");
	}

	return next();
});

// count: 0, 1, 2, 3
// result: "done"
