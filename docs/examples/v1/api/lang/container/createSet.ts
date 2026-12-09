import * as DArray from "@duplojs-v1/lang/array";
import * as DContainer from "@duplojs-v1/lang/container";

const visited = DContainer.createSet(["home", "home", "help"]);
visited.add("contact");
// already present
visited.add("help");
// true
const hasHome = visited.has("home");
// true
const removed = visited.delete("home");
// false
const removedAgain = visited.delete("home");
// reinserted at the end
visited.add("home");
// ["help", "contact", "home"]
const pages = DArray.from(visited);
// 3
const count = visited.size;
