import * as DCommon from "@duplojs-v1/lang/common";
import type * as DString from "@duplojs-v1/lang/string";

declare const rawName: string;

const name: string & DString.NotEmpty = DCommon.shameOnYou(rawName);
//    ^?
