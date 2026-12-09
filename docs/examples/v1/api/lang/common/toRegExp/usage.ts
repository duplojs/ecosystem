import * as DCommon from "@duplojs-v1/lang/common";

const acceptedStates = DCommon.toRegExp(["in.progress", "done"]);
// /^(?:in\.progress|done)$/
// true
const accepted = acceptedStates.test("in.progress");
// false
const rejected = acceptedStates.test("inXprogress");

const pattern = /report/i;
const samePattern = DCommon.toRegExp(pattern);
// true
const sameInstance = samePattern === pattern;
// true
const matches = samePattern.test("REPORT");
