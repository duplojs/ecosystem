import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

class MissingError extends DCommon.DuploJSError.parentClass("missing") {}
class ForbiddenError extends DCommon.DuploJSError.parentClass("forbidden") {}

declare const result: DEither.Left<"load-error", MissingError | ForbiddenError> | DEither.Success<string>;

const separated = DEither.extractErrorInLeft(result, "missing");
//      ^?
