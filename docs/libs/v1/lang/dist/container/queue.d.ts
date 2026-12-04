import * as DEither from '../either';
import type * as DKind from '../kind';
export declare const queueKind: DKind.Handler<DKind.Definition<"@DuplojsLangContainer/queue", unknown>>;
export interface Queue extends DKind.Kind<typeof queueKind> {
    readonly inRunning: number;
    readonly concurrency: number;
    add<GenericOutput extends unknown>(task: () => GenericOutput): Promise<Awaited<GenericOutput> | DEither.Left<"execution-error", unknown>>;
    addExternal(): Promise<() => void>;
}
export interface CreateQueueParams {
    concurrency?: number;
}
export declare function createQueue(params?: CreateQueueParams): Queue;
