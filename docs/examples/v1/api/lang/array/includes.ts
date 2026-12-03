import * as DArray from "@duplojs-v1/lang/array";

const permissions = ["read", "write"];

if (DArray.includes(permissions, "write")) {
	// Editing is available.
}
