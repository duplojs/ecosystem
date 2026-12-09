import * as DContainer from "@duplojs-v1/lang/container";

const undo = DContainer.createStack<string>();
undo.push("type title", "insert image", "change color");
// "change color"
const firstUndo = undo.pop();
//    ^?
// "insert image"
const secondUndo = undo.pop();
// 1
const remaining = undo.length;
undo.clear();
// undefined
const empty = undo.pop();
