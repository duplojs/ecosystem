import type * as DCommon from '../common';
import type * as DKind from '../kind';
export declare const stackKind: DKind.Handler<DKind.Definition<"@DuplojsLangContainer/stack", unknown>>;
export interface Stack<GenericValue extends unknown = unknown> extends DKind.Kind<typeof stackKind>, Iterable<GenericValue, unknown> {
    readonly length: number;
    readonly push: DCommon.Forward<(...values: GenericValue[]) => number>;
    readonly pop: DCommon.Forward<() => GenericValue | undefined>;
    readonly clear: DCommon.Forward<() => void>;
}
export declare function createStack<GenericValue extends unknown = unknown>(defaultValue?: Iterable<GenericValue>): Stack<GenericValue>;
