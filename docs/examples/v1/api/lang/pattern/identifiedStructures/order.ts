import * as DCommon from "@duplojs-v1/lang/common";
import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import type * as DEither from "@duplojs-v1/lang/either";
import * as DModeling from "@duplojs-v1/lang/modeling";

export namespace Order {
	const namespace = DModeling.createEntityNamespace("Order");

	export const Id = namespace.createNewType(
		"Id",
		DDataStructure.string(),
	);
	export type Id = DDataStructure.StructureValue<typeof Id>;

	export const Pending = DModeling.createTaggedObject("Pending", {});
	export const Shipped = DModeling.createTaggedObject("Shipped", {});
	export const Cancelled = DModeling.createTaggedObject("Cancelled", {});
	export const Returned = DModeling.createTaggedObject("Returned", {});

	export const Entity = namespace.createEntity(
		() => ({
			id: Id,
			state: DDataStructure.union([
				Pending,
				Shipped,
				Cancelled,
				Returned,
			]),
		}),
	);
	export type Entity = DDataStructure.StructureValue<typeof Entity>;
}

export const ShipOrder = DModeling.createFact<
	"Shipped",
	{ tracking: string },
	typeof Order.Entity
>("Shipped")(
	({ applyFact }) => (order: Order.Entity, tracking: string) => {
		const payload = { tracking };

		return DCommon.pipe(
			order,
			Order.Entity.update({ state: Order.Shipped.new({}) }),
			applyFact(payload),
		);
	},
);

export const CancelOrder = DModeling.createFact<
	"Cancelled",
	{ reason: string },
	typeof Order.Entity
>("Cancelled")(
	({ applyFact }) => (order: Order.Entity, reason: string) => {
		const payload = { reason };

		return DCommon.pipe(
			order,
			Order.Entity.update({ state: Order.Cancelled.new({}) }),
			applyFact(payload),
		);
	},
);

export const ReturnOrder = DModeling.createFact<
	"Returned",
	{ reason: string },
	typeof Order.Entity
>("Returned")(
	({ applyFact }) => (order: Order.Entity, reason: string) => {
		const payload = { reason };

		return DCommon.pipe(
			order,
			Order.Entity.update({ state: Order.Returned.new({}) }),
			applyFact(payload),
		);
	},
);

export type OrderEvent = DEither.GetValue<
	| ReturnType<typeof ShipOrder.run>
	| ReturnType<typeof CancelOrder.run>
	| ReturnType<typeof ReturnOrder.run>
>;
