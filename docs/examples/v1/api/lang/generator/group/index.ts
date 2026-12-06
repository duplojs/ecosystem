import * as DGenerator from "@duplojs-v1/lang/generator";

interface LogEntry {
	level: "error" | "info";
	message: string;
}

declare function readLogEntries(): Generator<LogEntry>;

// The source yields: error "Disk full", info "Retry", error "Access denied".
const messagesByLevel = DGenerator.group(
	readLogEntries(),
	(entry, { output }) => entry.level === "error"
		? output("error", entry.message)
		: output("info", entry.message),
);
void messagesByLevel;
//   ^?
// { error: ["Disk full", "Access denied"], info: ["Retry"] }
