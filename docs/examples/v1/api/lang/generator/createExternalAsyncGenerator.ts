import * as DGenerator from "@duplojs-v1/lang/generator";

// A consumer starts waiting before an external producer sends the reading.
const reading = DGenerator.createExternalAsyncGenerator<number>();
const pendingReading = reading.asyncGenerator.next();
reading.next(21);
// { value: 21, done: false }
const first = await pendingReading;
// { value: undefined, done: true }
const end = await reading.asyncGenerator.next();

// The producer can also close the pending sequence without a reading.
const cancelled = DGenerator.createExternalAsyncGenerator<number>();
const pendingCancellation = cancelled.asyncGenerator.next();
cancelled.exit();
// { value: undefined, done: true }
const result = await pendingCancellation;
