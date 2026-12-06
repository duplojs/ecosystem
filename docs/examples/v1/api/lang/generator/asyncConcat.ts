import * as DArray from "@duplojs-v1/lang/array";
import * as DGenerator from "@duplojs-v1/lang/generator";

// Each source delivers its messages progressively.
declare const archivedMessages: Iterable<string>;
declare const remoteMessages: AsyncIterable<string>;

const messages = DGenerator.asyncConcat(archivedMessages, remoteMessages);

const result = await DArray.from(messages);
