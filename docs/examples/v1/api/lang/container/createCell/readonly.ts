import * as DContainer from "@duplojs-v1/lang/container";

const count = DContainer.createCell(0);
const view: DContainer.ReadonlyCell<number> = count;
count.set(1);
// 1
const current = view.value;
