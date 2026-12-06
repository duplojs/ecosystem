import * as DCommon from "@duplojs-v1/lang/common";
import * as DGenerator from "@duplojs-v1/lang/generator";

interface Document {
	id: string;
	content: string;
}

declare function readDocuments(): AsyncGenerator<Document>;
declare function containsSensitiveData(content: string): Promise<boolean>;

// The source yields documents A1, A2 and A3. Only A2 contains sensitive data.
const documentsByVisibility = await DCommon.pipe(
	readDocuments(),
	DGenerator.asyncGroup(
		async(document, { output }) => {
			const sensitive = await containsSensitiveData(document.content);

			return sensitive
				? output("restricted", document.id)
				: output("public", document.id);
		},
	),
);
void documentsByVisibility;
//   ^?
// { public: ["A1", "A3"], restricted: ["A2"] }
