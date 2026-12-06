import * as DObject from "@duplojs-v1/lang/object";

const name = DObject.entry("name", "Ada");
//    ^?

const age = DObject.entry("age", 37);
const person = DObject.fromEntries([name, age]);
// { name: "Ada", age: 37 }
