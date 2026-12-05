import * as DString from "@duplojs-v1/lang/string";

const matches = DString.extractAll("id:42 id:43", /id:(?<number>\d+)/g);
const results = [...matches];
// [
//   { matchedValue: "id:42", groups: ["42"], namedGroups: { number: "42" }, offset: 0, self: "id:42 id:43" },
//   { matchedValue: "id:43", groups: ["43"], namedGroups: { number: "43" }, offset: 6, self: "id:42 id:43" },
// ]
