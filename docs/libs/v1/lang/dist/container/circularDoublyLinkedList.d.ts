import type * as DKind from '../kind';
export declare const circularDoublyLinkedListNodeKind: DKind.Handler<DKind.Definition<"@DuplojsLangContainer/circular-doubly-linked-list-node", unknown>>;
export interface CircularDoublyLinkedListNode<GenericValue extends unknown = unknown> extends DKind.Kind<typeof circularDoublyLinkedListNodeKind> {
    readonly value: GenericValue;
    readonly next: CircularDoublyLinkedListNode<GenericValue>;
    readonly previous: CircularDoublyLinkedListNode<GenericValue>;
}
export declare const circularDoublyLinkedListKind: DKind.Handler<DKind.Definition<"@DuplojsLangContainer/circular-doubly-linked-list", unknown>>;
export interface CircularDoublyLinkedList<GenericValue extends unknown = unknown> extends DKind.Kind<typeof circularDoublyLinkedListKind>, Iterable<GenericValue, unknown> {
    readonly firstNode: (CircularDoublyLinkedListNode<GenericValue> | undefined);
    readonly length: number;
    add(value: GenericValue): void;
    prepend(value: GenericValue): void;
    pop(): GenericValue | undefined;
    shift(): GenericValue | undefined;
    first(): GenericValue | undefined;
    last(): GenericValue | undefined;
    clear(): void;
}
export declare function createCircularDoublyLinkedList<GenericValue extends unknown = unknown>(iterable?: Iterable<GenericValue>): CircularDoublyLinkedList<GenericValue>;
