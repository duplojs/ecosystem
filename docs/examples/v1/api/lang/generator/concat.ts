import * as DArray from "@duplojs-v1/lang/array";
import * as DGenerator from "@duplojs-v1/lang/generator";

const morning = DGenerator.loop(({ count, next, exit }) => count < 2 ? next(`morning-${count + 1}`) : exit());
const afternoon = new Set(["afternoon-1", "afternoon-2"]);

const appointments = DGenerator.concat(morning, afternoon);

const result = DArray.from(appointments);
// ["morning-1", "morning-2", "afternoon-1", "afternoon-2"]
