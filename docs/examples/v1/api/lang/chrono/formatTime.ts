import * as DChrono from "@duplojs-v1/lang/chrono";

const duration = DChrono.createTimeOrThrow(90_061);

// "00:01:30.061"
DChrono.formatTime(duration, "HH:mm:ss.SSS");
// "-01:30"
DChrono.formatTime("time90061-", "mm:ss");
