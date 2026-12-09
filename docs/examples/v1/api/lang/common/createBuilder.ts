import * as DCommon from "@duplojs-v1/lang/common";

interface Person {
	name: string;
	age: number;
}

interface PersonBuilder extends DCommon.Builder<Person> {
	setName(name: string): PersonBuilder;
	setAge(age: number): PersonBuilder;
	build(): Person;
}

const personBuilder = DCommon.createBuilder<PersonBuilder>("person-doc-example")
	.set("setName", ({ args: [name], accumulator, next }) => next({
		...accumulator,
		name,
	}))
	.set("setAge", ({ args: [age], accumulator, next }) => next({
		...accumulator,
		age,
	}))
	.set("build", ({ accumulator }) => accumulator);

const initial = personBuilder.use({
	name: "Ada",
	age: 30,
});
const person = initial.setName("Grace").setAge(40).build();
//    ^?

// { name: "Grace", age: 40 }
void person;
// { name: "Ada", age: 30 }
void initial.build();
