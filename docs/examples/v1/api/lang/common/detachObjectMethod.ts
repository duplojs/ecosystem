import * as DCommon from "@duplojs-v1/lang/common";

const formatter = {
	prefix: "User: ",
	format(name: string) {
		return this.prefix + name;
	},
};
const format = DCommon.detachObjectMethod(formatter, "format");
//    ^?

const label = DCommon.pipe(
	"Ada",
	format,
);
// "User: Ada"
void label;
