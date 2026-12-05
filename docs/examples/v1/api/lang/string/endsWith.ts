import * as DString from "@duplojs-v1/lang/string";

declare const filename: string;

if (DString.endsWith(filename, ".csv")) {
	void filename;
	//    ^?
}
