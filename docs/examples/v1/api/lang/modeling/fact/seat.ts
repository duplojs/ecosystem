import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DModeling from "@duplojs-v1/lang/modeling";
import * as DPattern from "@duplojs-v1/lang/pattern";
import * as DEither from "@duplojs-v1/lang/either";
import { Client } from "./client";

export namespace Seat {
	const namespace = DModeling.createEntityNamespace("Seat");

	export const AvailableState = DModeling.createTaggedObject("AvailableState", {});
	export type AvailableState = DDataStructure.StructureValue<typeof AvailableState>;

	export const SoldState = DModeling.createTaggedObject("SoldState", {
		ownerId: Client.Id,
	});
	export type SoldState = DDataStructure.StructureValue<typeof SoldState>;

	export const Entity = namespace.createEntity(() => ({
		state: DDataStructure.union([AvailableState, SoldState]),
	}));
	export type Entity = DDataStructure.StructureValue<typeof Entity>;

	export const AvailableFlag = DModeling.createFlag<
		"Available",
		AvailableState,
		typeof Entity
	>("Available");
	export type AvailableFlag = DModeling.GetFlag<typeof AvailableFlag>;

	export const SoldFlag = DModeling.createFlag<
		"Sold",
		SoldState,
		typeof Entity
	>("Sold");
	export type SoldFlag = DModeling.GetFlag<typeof SoldFlag>;

	export function refineState<
		GenericSeat extends Entity,
	>(seat: GenericSeat) {
		return DPattern.matchWithTaggedObject(
			seat.state,
			{
				AvailableState: (state) => DEither.result(
					"available",
					AvailableFlag.append(seat, state),
				),

				SoldState: (state) => DEither.result(
					"sold",
					SoldFlag.append(seat, state),
				),
			},
		);
	}
}
