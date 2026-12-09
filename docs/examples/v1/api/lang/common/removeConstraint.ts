// @errors: 2322
import * as DCommon from "@duplojs-v1/lang/common";
import type * as DString from "@duplojs-v1/lang/string";

declare const name: string & DString.MinCharacters<3>;

const plainName = DCommon.removeConstraint(name);
//    ^?

// @ts-expect-error The literal remains, but its constraint was removed.
const constrained: string & DString.MinCharacters<3> = plainName;
