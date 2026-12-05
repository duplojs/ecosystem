import * as DString from "@duplojs-v1/lang/string";

// 9
const last = DString.lastIndexOf("red-blue-red", "red");
// 0
const before = DString.lastIndexOf("red-blue-red", "red", 8);
// undefined
const missing = DString.lastIndexOf("red-blue-red", "green");
