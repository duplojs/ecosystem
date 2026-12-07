import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const businessCode = DDataStructure.refine(
	(value: string) => value.startsWith("PRO-") && value.length === 7,
).addMessage("Expected PRO- followed by three characters.");

const structure = DDataStructure.string([businessCode]);
type Value = DDataStructure.StructureValue<typeof structure>;
//   ^?

// true
structure.is("PRO-123");
// false
structure.is("PRO-12");
