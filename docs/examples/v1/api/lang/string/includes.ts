import * as DString from "@duplojs-v1/lang/string";

declare const message: string;

if (DString.includes(message, "world")) {
	void message;
	//    ^?
}
