import type * as DCommon from "@scripts/common";
import type * as DKind from "@scripts/kind";
import { createKind } from "./kind";

export const setKind = createKind("set");

export interface ReadonlySet<
	GenericValue extends unknown = unknown,
> extends DKind.Kind<typeof setKind>, Iterable<GenericValue, unknown> {
	readonly size: number;
	readonly has: DCommon.Forward<(value: GenericValue) => boolean>;
}

export interface Set<
	GenericValue extends unknown = unknown,
> extends ReadonlySet<GenericValue> {
	readonly add: DCommon.Forward<(value: GenericValue) => void>;
	readonly delete: DCommon.Forward<(value: GenericValue) => boolean>;
}

export function createSet<
	GenericValue extends unknown = unknown,
>(
	values?: Iterable<GenericValue>,
): Set<GenericValue> {
	return setKind.setTo(new globalThis.Set(values), null);
}
