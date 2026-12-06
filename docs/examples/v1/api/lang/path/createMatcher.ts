import * as DArray from "@duplojs-v1/lang/array";
import * as DPath from "@duplojs-v1/lang/path";

const isSourceFile = DPath.createMatcher(["*.ts", "!dist", "!*.test.ts"]);
const paths = [
	DPath.declarePath("src/index.ts"),
	DPath.declarePath("src/index.test.ts"),
	DPath.declarePath("dist/index.ts"),
	DPath.declarePath("README.md"),
];

const selected = DArray.filter(paths, isSourceFile);
// ["src/index.ts"]

const isNestedConfig = DPath.createMatcher("src/**/config?.[jt]s");
// true
const matches = isNestedConfig(DPath.declarePath("src/app/config1.ts"));
// false
const misses = isNestedConfig(DPath.declarePath("src/config12.ts"));
