import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";

declare const state: "ready" | "queued" | "blocked";

const message = DPattern.match(state)
	.whenNot(
		DCommon.or([DCommon.equal("ready"), DCommon.equal("queued")]),
		(value) => {
			void value;
			//   ^?
			return "Attention required" as const;
		},
	)
	.when(
		DCommon.equal("ready"),
		() => "Start" as const,
	)
	.with(
		"queued",
		() => "Wait" as const,
	)
	.exhaustive();
