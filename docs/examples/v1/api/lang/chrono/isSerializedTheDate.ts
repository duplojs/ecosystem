import * as DChrono from "@duplojs-v1/lang/chrono";

declare const input: string;

if (DChrono.isSerializedTheDate(input)) {
	void input;
	//    ^?
	DChrono.toTimestamp(input);
}

// false
DChrono.isSerializedTheDate("2021-01-01");
