import type * as DCommon from '../common';
import type * as DKind from '../kind';
export declare const setKind: DKind.Handler<DKind.Definition<"@DuplojsLangContainer/set", unknown>>;
export interface ReadonlySet<GenericValue extends unknown = unknown> extends DKind.Kind<typeof setKind>, Iterable<GenericValue, unknown> {
    readonly size: number;
    readonly has: DCommon.Forward<(value: GenericValue) => boolean>;
}
export interface Set<GenericValue extends unknown = unknown> extends ReadonlySet<GenericValue> {
    readonly add: DCommon.Forward<(value: GenericValue) => void>;
    readonly delete: DCommon.Forward<(value: GenericValue) => boolean>;
}
export declare function createSet<GenericValue extends unknown = unknown>(values?: Iterable<GenericValue>): Set<GenericValue>;
