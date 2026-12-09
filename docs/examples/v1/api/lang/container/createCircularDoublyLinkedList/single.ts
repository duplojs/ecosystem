import * as DContainer from "@duplojs-v1/lang/container";

const list = DContainer.createCircularDoublyLinkedList<number>();
// undefined
const missing = list.shift();
list.add(42);
// 42
const first = list.first();
// 42
const last = list.last();
// 42
const removed = list.pop();
// 0
const count = list.length;
list.prepend(7);
// empty and ready to reuse
list.clear();
