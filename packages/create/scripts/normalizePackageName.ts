import * as DCommon from "@duplojs/lang/common";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DModeling from "@duplojs/lang/modeling";
import * as DString from "@duplojs/lang/string";

export const PackageName = DModeling.createNewType(
	"PackageName",
	DDataStructure.string(),
	[
		DDataStructure.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
	],
);
export type PackageName = DDataStructure.StructureValue<typeof PackageName>;

export function normalizePackageName(value: string) {
	return DCommon.pipe(
		value,
		DString.toLowerCase,
		DString.replaceAll(/[^a-z0-9]+/g, "-"),
		DString.replaceAll(/^-|-$/g, ""),
		PackageName.parse,
	);
}
