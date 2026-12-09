import * as DArray from "@duplojs-v1/lang/array";
import * as DContainer from "@duplojs-v1/lang/container";

const playlist = DContainer.createCircularDoublyLinkedList(["second", "third"]);
playlist.prepend("first");
playlist.add("fourth");
// "first"
const first = playlist.first();
// "fourth"
const last = playlist.last();
// "first"
const played = playlist.shift();
// "fourth"
const removed = playlist.pop();
// ["second", "third"]
const remaining = DArray.from(playlist);
// 2
const count = playlist.length;
