import * as DKind from "@duplojs-v1/lang/kind";

const jobKind = DKind.create<"job", number>("job");
const JobBase = DKind.parentClass(jobKind);

class Job extends JobBase {
	public constructor(id: number, public title: string) {
		super(id);
	}
}

const job = new Job(42, "Send invoice");
// 42
jobKind.getValue(job);
// true
void (job instanceof JobBase);
