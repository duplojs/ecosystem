import * as DContainer from "@duplojs-v1/lang/container";

const list = DContainer.createCircularDoublyLinkedList(["A", "B"]);
const first = list.firstNode;
if (first) {
	// "B"
	const last = first.previous.value;
	// true
	const backAtFirst = first.next.next === first;
}
