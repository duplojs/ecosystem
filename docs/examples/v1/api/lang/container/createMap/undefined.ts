import * as DContainer from "@duplojs-v1/lang/container";

const settings = DContainer.createMap<string, number | undefined>();
settings.set("timeout", undefined);
// undefined
const value = settings.get("timeout");
// true
const present = settings.has("timeout");
// false
const absent = settings.has("retries");
