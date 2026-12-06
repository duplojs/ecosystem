import * as DArray from "@duplojs-v1/lang/array";
import * as DGenerator from "@duplojs-v1/lang/generator";

declare const pendingIds: AsyncIterable<number>;
declare function loadName(id: number): Promise<string>;

const names = DGenerator.asyncMap(pendingIds, loadName);

const result = await DArray.from(names);
