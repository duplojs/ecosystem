import * as DContainer from "@duplojs-v1/lang/container";

const currentUser = DContainer.createCell<string>();
//    ^?

function signIn(name: string) {
	currentUser.set(name);
}

signIn("Ada");
// "Hello, Ada"
const greeting = `Hello, ${currentUser.value}`;
// signed out
currentUser.set(undefined);
