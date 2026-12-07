import * as DCommon from "@duplojs/lang/common";

export const bodyOptionsHeaderKey = "x-duplojs-body-options";
export const jsonCodecsBodyOption = "json-codecs";
export const jsonCodecsBodyOptionRegExp = new RegExp(
	`(?:^|,)\\s*${DCommon.escapeRegExp(jsonCodecsBodyOption)}\\s*(?=,|$)`,
);
export const advancedBodyOption = "advanced";
export const streamBodyOption = "stream";
