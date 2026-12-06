import * as DKind from "@duplojs-v1/lang/kind";

const priority = DKind.create<"priority", number>("priority");
const message = priority.addTo({ text: "Hello" }, 2);

// true
DKind.isRuntimeKey(priority.runTimeKey);
// false
DKind.isRuntimeKey("text");
// The message contains both keys, but only the first has the kind prefix.
void message;
