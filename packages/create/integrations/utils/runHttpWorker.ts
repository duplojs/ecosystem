import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { pathToFileURL } from "node:url";
import * as DObject from "@duplojs/lang/object";

if (isMainThread) {
	const [, , variablesArgument, url] = process.argv;
	const variables = JSON.parse(variablesArgument!) as Record<string, string>;
	const worker = new Worker(new URL(import.meta.url), {
		env: DObject.override(DObject.omit(process.env, ["HOST", "PORT", "ENVIRONMENT"]), variables),
		workerData: pathToFileURL(`${process.cwd()}/src/infrastructure/http/main.ts`).href,
		stdout: true,
	});
	worker.stdout.resume();

	try {
		await new Promise<void>((resolve, reject) => {
			worker.once("message", resolve);
			worker.once("error", reject);
			worker.once("exit", (code) => reject(new Error(`HTTP worker exited with code ${code}`)));
		});

		if (url) {
			const response = await fetch(url);
			console.log(JSON.stringify({
				status: response.status,
				information: response.headers.get("information"),
				body: await response.text(),
			}));
		}
	} finally {
		await worker.terminate();
	}
} else {
	await import(workerData as string);
	parentPort!.postMessage("ready");
}
