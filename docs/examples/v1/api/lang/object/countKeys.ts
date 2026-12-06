import * as DObject from "@duplojs-v1/lang/object";

const filters = {
	category: "books",
	available: true,
};
const activeFilterCount = DObject.countKeys(filters);
// 2
