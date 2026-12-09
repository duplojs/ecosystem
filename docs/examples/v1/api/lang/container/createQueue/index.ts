import * as DContainer from "@duplojs-v1/lang/container";

const queue = DContainer.createQueue({ concurrency: 2 });

function loadReport(id: string) {
	return Promise.resolve(`Report ${id}`);
}

const first = queue.add(() => loadReport("A"));
const second = queue.add(() => loadReport("B"));
const third = queue.add(() => loadReport("C"));
// Two places are occupied. C waits for a place.
const running = queue.inRunning;
// 2
const results = await Promise.all([first, second, third]);
//    ^?
