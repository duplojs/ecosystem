import * as DChrono from "@duplojs-v1/lang/chrono";

declare const input: string;

if (DChrono.isSerializedTheTime(input)) {
	void input;
	//    ^?
	DChrono.toTimeValue(input);
}

// false
DChrono.isSerializedTheTime("90:000");
