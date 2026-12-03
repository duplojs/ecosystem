import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const items = ["apples", "pears", "oranges"];

const list = DCommon.pipe(
	items,
	DArray.map((item, { index, self }) => {
		if (DArray.isLastIndex(self, index)) {
			return item;
		}

		return `${item}, `;
	}),
	DString.join(""),
);
