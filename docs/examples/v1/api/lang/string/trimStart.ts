import * as DString from "@duplojs-v1/lang/string";

const value = DString.trimStart(" \t hello world \n");
//    ^?
// "hello world \n"
