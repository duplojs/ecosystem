import { createRequire } from "node:module";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DEither from "@duplojs/lang/either";
import * as DSPath from "@duplojs/server/path";
import * as DSFile from "@duplojs/server/file";
import * as DModeling from "@duplojs/lang/modeling";

export const PackageVersion = DModeling.createNewType(
	"PackageVersion",
	DDataStructure.string(),
	[
		DDataStructure.regex(/^[0-9]+.[0-9]+.[0-9]+(-beta\.[0-9]+)?$/),
	],
);
export type PackageVersion = DDataStructure.StructureValue<typeof PackageVersion>;

const packageMetadataStructure = DDataStructure.object({ version: PackageVersion });

export function getVersion() {
	return DEither.rightAsyncPipe(
		DEither.safeCallback(() => createRequire(import.meta.url).resolve("@duplojs/create/package.json")),
		DSPath.createAbsolute,
		DSFile.readJsonFile,
		packageMetadataStructure.parse,
		({ version }) => version,
	);
}
