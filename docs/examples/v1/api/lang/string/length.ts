import * as DString from "@duplojs-v1/lang/string";

const length = DString.length("hello");
//    ^?
// Result: 5.

const emptyLength = DString.length("");
// Result: 0.

const emojiLength = DString.length("😀");
// Result: 2, because the emoji uses two UTF-16 code units.
