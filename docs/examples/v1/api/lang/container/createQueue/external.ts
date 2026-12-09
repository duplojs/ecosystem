import * as DContainer from "@duplojs-v1/lang/container";

const queue = DContainer.createQueue({ concurrency: 1 });
// reserves the only place
const release = await queue.addExternal();
// waits for release
const waiting = queue.add(() => "processed");
try {
	await Promise.resolve("external work");
} finally {
	release();
}
// "processed"
const result = await waiting;
