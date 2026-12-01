import * as DEither from "@duplojs-v1/lang/either";

type SaveResult = DEither.Success<string> | DEither.Left<"invalid">;
type ExpectedResult = DEither.Right<"saved", string> | DEither.Left<"invalid">;

declare function save(): SaveResult;

// The information "success" does not match the expected information "saved".
// @ts-expect-error The actual result is not assignable to ExpectedResult.
DEither.expect<ExpectedResult>(save());

// The actual result satisfies this contract.
const checked = DEither.expect<SaveResult>(save());
