import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";

declare const status: "ready" | "queued" | "blocked";

const label = DCommon.pipe(
	DPattern.whenNot(
		status,
		DCommon.or([DCommon.equal("ready"), DCommon.equal("queued")]),
		(value) => {
			void value;
			//   ^?
			return `Attention: ${value}` as const;
		},
	),
	DPattern.when(
		DCommon.equal("ready"),
		() => "Start" as const,
	),
	DPattern.otherwise((remaining) => {
		void remaining;
		//   ^?
		return "Wait" as const;
	}),
);
