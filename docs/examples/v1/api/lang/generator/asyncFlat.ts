import * as DArray from "@duplojs-v1/lang/array";
import * as DGenerator from "@duplojs-v1/lang/generator";

// Each page is delivered asynchronously and contains a sequence of names.
declare const pages: AsyncIterable<Iterable<string>>;

const names = DGenerator.asyncFlat(pages);

const result = await DArray.from(names);
