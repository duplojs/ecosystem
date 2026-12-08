import type * as DCommon from "@scripts/common";
import { type ApplyFormat } from "./constraints";
import { type IsLiteral } from "./types";

type IncludesOutput<
	GenericString extends string,
	GenericSearchString extends string,
> = GenericString extends string
	? ApplyFormat<GenericString> extends `${string}${GenericSearchString}${string}`
		? GenericString
		: GenericString & `${string}${GenericSearchString}${string}`
	: never;

export function includes<
	GenericString extends string,
	GenericSearchString extends string,
>(
	searchString: (
		& GenericSearchString
		& (
			IsLiteral<GenericSearchString> extends true
				? unknown
				: never
		)
	),
): (
	string: GenericString,
) => string is IncludesOutput<
	GenericString,
	GenericSearchString
>;

export function includes<
	GenericString extends string,
>(
	searchString: string,
): (
	string: GenericString,
) => boolean;

export function includes<
	GenericString extends string,
	GenericSearchString extends string,
>(
	string: GenericString,
	searchString: (
		& GenericSearchString
		& (
			IsLiteral<GenericSearchString> extends true
				? unknown
				: never
		)
	),
): string is IncludesOutput<
	GenericString,
	GenericSearchString
>;

export function includes<
	GenericString extends string,
>(
	searchString: string,
	string: GenericString,
): boolean;

export function includes(
	...args:
		| [searchString: string]
		| [string: string, searchString: string]
): any {
	if (args.length === 1) {
		const [searchString] = args;

		return (string: string) => includes(string, searchString);
	}

	const [string, searchString] = args;

	return string.includes(searchString);
}
