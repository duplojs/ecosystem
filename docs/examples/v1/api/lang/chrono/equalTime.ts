import * as DChrono from "@duplojs-v1/lang/chrono";

const targetDuration = DChrono.createTime(1, "hour");
const sessionDuration = DChrono.createTime(60, "minute");
const shortSession = DChrono.createTime(45, "minute");

if (DChrono.equalTime(sessionDuration, targetDuration)) {
	// The session reaches the target, even though its unit was different.
}

if (DChrono.equalTime(shortSession, targetDuration)) {

}
// No message: 45 minutes is not equal to one hour.
