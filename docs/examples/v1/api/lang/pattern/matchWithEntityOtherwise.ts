// @filename: examples/v1/api/lang/pattern/matchWithEntityOtherwise.ts
// ---cut---
import * as DPattern from "@duplojs-v1/lang/pattern";
import type { Contact } from "./identifiedStructures/contacts";

declare const contact: Contact;

const label = DPattern.matchWithEntityOtherwise(
	contact,
	{
		Supplier: (value) => {
			void value;
			//   ^?
			return `Supplier: ${value.company}`;
		},
	},
	(other) => {
		void other;
		//   ^?
		return `Contact: ${other.name}`;
	},
);
