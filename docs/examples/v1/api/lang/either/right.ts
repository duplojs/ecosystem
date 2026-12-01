import * as DEither from "@duplojs-v1/lang/either";

const ready = DEither.right("ready");
const userFound = DEither.right("user-found", "Alice");
