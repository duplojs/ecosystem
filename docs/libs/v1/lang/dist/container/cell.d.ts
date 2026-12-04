import type * as DKind from '../kind';
import type * as DCommon from '../common';
export declare const cellKind: DKind.Handler<DKind.Definition<"@DuplojsLangContainer/cell", unknown>>;
export interface ReadonlyCell<GenericElement extends unknown = unknown> extends DKind.Kind<typeof cellKind> {
    readonly value: GenericElement;
}
export interface Cell<GenericElement extends unknown = unknown> extends ReadonlyCell<GenericElement> {
    readonly set: DCommon.Forward<(value: GenericElement) => void>;
}
export declare function createCell<GenericValue extends unknown = unknown>(): Cell<GenericValue | undefined>;
export declare function createCell<GenericValue extends unknown = unknown>(value: GenericValue): Cell<GenericValue>;
