// @errors: 2345
import * as DCommon from "@duplojs-v1/lang/common";
import type * as DString from "@duplojs-v1/lang/string";

declare const name: string & DString.MinCharacters<15>;
//            ^?
const shorterRequirement: string & DString.MinCharacters<10> = DCommon.cast(name);
//    ^?

// @ts-expect-error A minimum of 5 does not prove a minimum of 10.
const invalid: string & DString.MinCharacters<10> = DCommon.cast("Alice");
