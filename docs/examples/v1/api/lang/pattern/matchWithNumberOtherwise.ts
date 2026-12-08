import * as DPattern from "@duplojs-v1/lang/pattern";

declare const responseCode: 200 | 201 | 404 | 503;

const action = DPattern.matchWithNumberOtherwise(
	responseCode,
	{
		404: (code) => {
			void code;
			//   ^?
			return "show missing page" as const;
		},
		503: () => "retry later" as const,
	},
	(code) => {
		void code;
		//   ^?
		return "show response" as const;
	},
);
void action;
//   ^?
