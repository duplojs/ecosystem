import * as DCommon from "@scripts/common";
import * as DDataStructure from "@scripts/dataStructure";
import * as DModeling from "@scripts/modeling";
import * as DEither from "@scripts/either";
import type * as DString from "@scripts/string";

describe("createEntityNamespace", () => {
	it("creates consistently prefixed modeling helpers", () => {
		const namespace = DModeling.createEntityNamespace("User");
		const name = namespace.createNewType("Name", DDataStructure.string());
		const entity = namespace.createEntity(() => ({ name }));

		type _CheckName = DCommon.ExpectType<
			typeof name,
			DModeling.NewTypeStructure<"UserName", string, readonly []>,
			"strict"
		>;
		type _CheckEntity = DCommon.ExpectType<
			typeof entity,
			DModeling.EntityStructure<
				"User",
				{ readonly name: string & DModeling.NewType<"UserName"> }
			>,
			"strict"
		>;

		expect(namespace.name).toBe("User");
		expect(name.name).toBe("UserName");
		expect(entity.name).toBe("User");
	});

	it("infers a tagged object with the entity prefix from its shape", () => {
		const namespace = DModeling.createEntityNamespace("User");
		const structure = namespace.createTaggedObject("Created", {
			name: DDataStructure.string(),
		});
		const value = structure.new({ name: "Jane" });

		type _CheckStructure = DCommon.ExpectType<
			typeof structure,
			DModeling.TaggedObjectStructure<
				DModeling.ObjectTag<"UserCreated"> & { readonly name: string }
			>,
			"strict"
		>;

		expect(structure.name).toBe("UserCreated");
		expect(DModeling.getTagValue(value)).toBe("UserCreated");
		expect(structure.check(value)).toStrictEqual(DEither.right("check-success", value));
	});

	it("creates a tagged object from a declared type in both forms", () => {
		interface UserCreated extends DModeling.ObjectTag<"UserCreated"> {
			readonly name: string & DString.MinCharacters<3>;
			readonly score: number | string;
		}
		const namespace = DModeling.createEntityNamespace("User");
		const shape = {
			name: DDataStructure.string([DDataStructure.minCharacters(3)]),
			score: DDataStructure.union([DDataStructure.number(), DDataStructure.string()]),
		};
		const direct = namespace.createTaggedObject<UserCreated>("Created", shape);
		const curried = DCommon.pipe(
			shape,
			namespace.createTaggedObject<UserCreated>("Created"),
		);
		const value = curried.new({
			name: DCommon.infer("Jane"),
			score: 12,
		});

		type _CheckDirect = DCommon.ExpectType<
			typeof direct,
			DModeling.TaggedObjectStructure<UserCreated>,
			"strict"
		>;
		type _CheckCurried = DCommon.ExpectType<
			typeof curried,
			DModeling.TaggedObjectStructure<UserCreated>,
			"strict"
		>;

		expect(direct.name).toBe("UserCreated");
		expect(curried.name).toBe("UserCreated");
		expect(DModeling.getTagValue(value)).toBe("UserCreated");
		expect(direct.check(value)).toStrictEqual(DEither.right("check-success", value));
		expect(curried.check(value)).toStrictEqual(DEither.right("check-success", value));

		// @ts-expect-error The suffix must match the declared tag.
		namespace.createTaggedObject<UserCreated>("Updated");
		// @ts-expect-error The entity prefix is added by the namespace.
		namespace.createTaggedObject<UserCreated>("UserCreated");
		// @ts-expect-error The declared tag must belong to this entity namespace.
		namespace.createTaggedObject<DModeling.ObjectTag<"AccountCreated">>("Created");

		const create = namespace.createTaggedObject<UserCreated>("Created");
		const extraShape = {
			...shape,
			active: DDataStructure.boolean(),
		};
		const narrowerShape = {
			...shape,
			score: DDataStructure.number(),
		};
		const unconstrainedShape = {
			...shape,
			name: DDataStructure.string(),
		};
		// @ts-expect-error The score property is required.
		create({ name: shape.name });
		// @ts-expect-error Extra properties are rejected.
		create(extraShape);
		// @ts-expect-error A narrower score does not match the declared shape.
		create(narrowerShape);
		// @ts-expect-error The name constraint is required.
		create(unconstrainedShape);
	});

	it("prefixes grouped tagged objects while preserving group composition", () => {
		const namespace = DModeling.createEntityNamespace("User");
		const identity = DModeling.createObjectTagGroup("identity", { id: DDataStructure.number() });
		const event = DModeling.createObjectTagGroup("event", {});
		const structure = namespace.createTaggedObjectWithGroup("Created", [identity, [event, identity]], {
			name: DDataStructure.string(),
		});
		const value = structure.new({
			id: 1,
			name: "Jane",
		});

		type _CheckStructure = DCommon.ExpectType<
			typeof structure,
			DModeling.TaggedObjectStructure<
				DModeling.ObjectTag<"[identity][event]UserCreated"> & {
					readonly id: number;
					readonly name: string;
				}
			>,
			"strict"
		>;

		expect(structure.name).toBe("[identity][event]UserCreated");
		expect(DModeling.getTagValue(value)).toBe("[identity][event]UserCreated");
		expect(DEither.unwrapByInformationOrThrow(structure.check(value), "check-success")).toBe(value);
		expect(namespace).not.toHaveProperty("createObjectTagGroup");

		const empty = namespace.createTaggedObjectWithGroup("Ready", [], {});
		type _CheckEmptyName = DCommon.ExpectType<typeof empty.name, "UserReady", "strict">;
		expect(empty.name).toBe("UserReady");
	});

	it("validates declared grouped tagged objects with the entity prefix", () => {
		const namespace = DModeling.createEntityNamespace("User");
		const identity = DModeling.createObjectTagGroup("identity", { id: DDataStructure.number() });
		const event = DModeling.createObjectTagGroup("event", {});
		interface UserCreated extends DModeling.ObjectTagWithGroup<"UserCreated", readonly [
			DModeling.GetObjectTagGroup<typeof identity>,
			DModeling.GetObjectTagGroup<typeof event>,
		]> {
			readonly name: string & DString.MinCharacters<3>;
			readonly score: number | string;
		}
		const groups = [identity, event] as const;
		const shape = {
			name: DDataStructure.string([DDataStructure.minCharacters(3)]),
			score: DDataStructure.union([DDataStructure.number(), DDataStructure.string()]),
		};
		const create = namespace.createTaggedObjectWithGroup<UserCreated>("Created");
		const structure = DCommon.pipe(
			groups,
			(groups) => create(groups, shape),
		);
		const value = structure.new({
			id: 1,
			name: DCommon.infer("Jane"),
			score: 42,
		});

		type _CheckStructure = DCommon.ExpectType<
			typeof structure,
			DModeling.TaggedObjectStructure<UserCreated>,
			"strict"
		>;

		expect(structure.name).toBe("[identity][event]UserCreated");
		expect(DEither.unwrapByInformationOrThrow(structure.check(value), "check-success")).toBe(value);

		// @ts-expect-error The suffix must match the declared tag.
		namespace.createTaggedObjectWithGroup<UserCreated>("Updated");
		// @ts-expect-error The entity prefix is added by the namespace.
		namespace.createTaggedObjectWithGroup<UserCreated>("UserCreated");
		// @ts-expect-error The declared tag must belong to this entity namespace.
		namespace.createTaggedObjectWithGroup<DModeling.ObjectTag<"[identity]AccountCreated">>("Created");
		// @ts-expect-error Every declared group is required.
		create(identity, shape);
		// @ts-expect-error The declared group order must be respected.
		create([event, identity], shape);
		// @ts-expect-error The score property is required.
		create(groups, { name: shape.name });
		const extraShape = {
			...shape,
			extra: DDataStructure.boolean(),
		};
		// @ts-expect-error Additional properties are rejected.
		create(groups, extraShape);
		const narrowShape = {
			...shape,
			score: DDataStructure.number(),
		};
		// @ts-expect-error The complete score union must be represented.
		create(groups, narrowShape);
		const unconstrainedShape = {
			...shape,
			name: DDataStructure.string(),
		};
		// @ts-expect-error The name constraint must be preserved.
		create(groups, unconstrainedShape);
	});
});
