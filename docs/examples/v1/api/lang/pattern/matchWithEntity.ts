// @filename: examples/v1/api/lang/pattern/matchWithEntity.ts
// ---cut---
import * as DPattern from "@duplojs-v1/lang/pattern";
import type { Contact } from "./identifiedStructures/contacts";

declare const contact: Contact;

const label = DPattern.matchWithEntity(
	contact,
	{
		Customer: (value) => {
			void value;
			//   ^?
			return `Customer: ${value.name}`;
		},
		Supplier: (value) => `Supplier: ${value.company}`,
		Partner: (value) => `Partner: ${value.name}`,
	},
);
