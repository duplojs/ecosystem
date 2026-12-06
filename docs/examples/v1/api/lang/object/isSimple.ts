import * as DObject from "@duplojs-v1/lang/object";

// true
DObject.isSimple({ theme: "dark" });
// true
DObject.isSimple(Object.create(null) as object);
// false
DObject.isSimple(new Date());
// false
DObject.isSimple([]);

declare const input: unknown;

if (DObject.is(input) && DObject.isSimple(input)) {
	const checked = input;
	//    ^?
	const count = DObject.countKeys(checked);
}
