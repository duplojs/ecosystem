import * as DEither from "@duplojs-v1/lang/either";

const missing = DEither.left("user-not-found");
const invalid = DEither.left("invalid-input", "bad-email");
