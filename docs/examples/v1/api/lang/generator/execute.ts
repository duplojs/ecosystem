import * as DCommon from "@duplojs-v1/lang/common";
import * as DGenerator from "@duplojs-v1/lang/generator";

interface LogEntry {
	level: "info" | "error";
	message: string;
}

declare function readLogEntries(): Generator<LogEntry>;
declare function writeAlert(message: string): void;

const alerts = DCommon.pipe(
	readLogEntries(),
	DGenerator.filter((entry) => entry.level === "error"),
	DGenerator.map((entry) => writeAlert(entry.message)),
);
// No alerts have been written yet.

const result = DGenerator.execute(alerts);
// Every error has now been sent to writeAlert. The result is undefined.

declare function readRemoteLogEntries(): AsyncGenerator<LogEntry>;
declare function sendAlert(message: string): Promise<void>;

const remoteAlerts = DCommon.pipe(
	readRemoteLogEntries(),
	DGenerator.asyncFilter((entry) => entry.level === "error"),
	DGenerator.asyncMap((entry) => sendAlert(entry.message)),
);

await DGenerator.execute(remoteAlerts);
// The promise resolves after all matching alerts have been sent.
