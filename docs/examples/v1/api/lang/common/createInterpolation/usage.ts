import * as DCommon from "@duplojs-v1/lang/common";

const greeting = DCommon.createInterpolation("Hello {name}!");
const message = greeting({ name: "Ada" });
//    ^?
// "Hello Ada!" at runtime, typed as string.

const fixedMessage = DCommon.createInterpolation("Service ready", true);
const result = fixedMessage();
//    ^?
// "Service ready"
