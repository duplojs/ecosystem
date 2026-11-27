import type * as DCommon from "@scripts/common";
import type * as DKind from "@scripts/kind";
import { createKind } from "./kind";

export const mapKind = createKind("map");

export interface ReadonlyMap<
	GenericKey extends unknown = unknown,
	GenericValue extends unknown = unknown,
> extends DKind.Kind<typeof mapKind>, Iterable<readonly [GenericKey, GenericValue], unknown> {
	readonly size: number;
	readonly get: DCommon.Forward<(key: GenericKey) => GenericValue | undefined>;
	readonly has: DCommon.Forward<(key: GenericKey) => boolean>;
}

export interface Map<
	GenericKey extends unknown = unknown,
	GenericValue extends unknown = unknown,
> extends ReadonlyMap<GenericKey, GenericValue> {
	readonly set: DCommon.Forward<(key: GenericKey, value: GenericValue) => void>;
	readonly delete: DCommon.Forward<(key: GenericKey) => boolean>;
}

export function createMap<
	GenericKey extends unknown = unknown,
	GenericValue extends unknown = unknown,
>(
	entries?: Iterable<readonly [GenericKey, GenericValue]>,
): Map<GenericKey, GenericValue> {
	return mapKind.setTo(new globalThis.Map(entries), null);
}
