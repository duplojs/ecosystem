import * as DEither from "@duplojs-v1/lang/either";
import * as DString from "@duplojs-v1/lang/string";

declare const userId: Promise<number>;
declare function findUserName(id: number): Promise<DEither.Success<string> | DEither.Left<"user-not-found", undefined>>;
declare function validateName(name: string): DEither.Success<string> | DEither.Left<"invalid-name", undefined>;

const result = await DEither.rightAsyncPipe(
	userId,
	findUserName,
	validateName,
	DString.toLowerCase,
	DString.trim,
);

const output = result;
//    ^?
