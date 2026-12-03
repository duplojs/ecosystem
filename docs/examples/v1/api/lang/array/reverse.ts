import * as DArray from "@duplojs-v1/lang/array";

const events = ["created", "paid", "shipped"];

const latestFirst = DArray.reverse(events);
// ["shipped", "paid", "created"]

const endpoints = ["start", "finish"] as const;

const reversedEndpoints = DArray.reverse(endpoints);
//    ^?
// ["finish", "start"]
