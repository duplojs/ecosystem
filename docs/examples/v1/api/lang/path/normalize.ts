import * as DPath from "@duplojs-v1/lang/path";

const relative = DPath.normalize("src//module/../index.ts");
// relative: "src/index.ts"

const parent = DPath.normalize("../../src/./index.ts");
// parent: "../../src/index.ts"

const root = DPath.normalize("/workspace/../../");
// root: "/"

const invalid = DPath.normalize("invalid\0path");
// invalid: null
