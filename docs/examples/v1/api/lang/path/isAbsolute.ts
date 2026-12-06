import * as DPath from "@duplojs-v1/lang/path";

declare const input: string;

if (DPath.isAbsolute(input)) {
	const parent = DPath.getParentFolderPath(input);
	//    ^?
}

// true
DPath.isAbsolute("/workspace/src");
// false
DPath.isAbsolute("workspace/src");
// false
DPath.isAbsolute("/workspace/../src");
