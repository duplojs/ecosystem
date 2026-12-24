
import * as DArray from "@scripts/array";
import * as DCommon from "@scripts/common";
import * as DDataStructure from "@scripts/dataStructure";
import * as DEither from "@scripts/either";
import * as DModeling from "@scripts/modeling";
import type * as DString from "@scripts/string";

describe("tagged object groups", () => {
	describe("ObjectTagWithGroup with nested groups", () => {
		interface UserGroup extends DModeling.ObjectTagGroup<"user", { readonly id: number }> {}
		interface AccountGroup extends DModeling.ObjectTagGroup<"account", { readonly accountId: number }> {}
		interface CreationGroup extends DModeling.ObjectTagGroup<"creation"> {}

		it("flattens mutable and readonly tuples in first appearance order", () => {
			type Pending = DModeling.ObjectTagWithGroup<"pending", readonly [
				UserGroup,
				[AccountGroup, readonly [readonly [], CreationGroup]],
			]>;
			const input = DModeling.taggedObject<Pending>("[user][account][creation]pending", {
				id: 1,
				accountId: 2,
			});
			const tag = DModeling.getTagValue(input);

			expect(tag).toBe("[user][account][creation]pending");
			expect(input.id).toBe(1);
			expect(input.accountId).toBe(2);

			type _CheckTag = DCommon.ExpectType<typeof tag, "[user][account][creation]pending", "strict">;
		});

		it("removes duplicate groups from a flat tuple", () => {
			type Pending = DModeling.ObjectTagWithGroup<"pending", readonly [
				UserGroup,
				UserGroup,
				AccountGroup,
				UserGroup,
				AccountGroup,
			]>;
			const properties = {
				id: 1,
				accountId: 2,
			};
			const input = DModeling.taggedObject<Pending>("[user][account]pending", properties);
			const tag = DModeling.getTagValue(input);

			expect(tag).toBe("[user][account]pending");

			type _CheckTag = DCommon.ExpectType<typeof tag, "[user][account]pending", "strict">;

			// @ts-expect-error Duplicate groups are not repeated in the computed tag.
			DModeling.taggedObject<Pending>("[user][user][account]pending", properties);
		});

		it("removes duplicates across nested and reusable tuples", () => {
			type UserAccountGroups = readonly [UserGroup, AccountGroup];
			type Pending = DModeling.ObjectTagWithGroup<"pending", readonly [
				CreationGroup,
				UserAccountGroups,
				readonly [AccountGroup, readonly [CreationGroup, UserGroup]],
				UserAccountGroups,
			]>;
			const input = DModeling.taggedObject<Pending>("[creation][user][account]pending", {
				id: 1,
				accountId: 2,
			});
			const tag = DModeling.getTagValue(input);

			expect(tag).toBe("[creation][user][account]pending");
			expect(DModeling.hasTagGroup(input, "user")).toBe(true);

			type _CheckTag = DCommon.ExpectType<typeof tag, "[creation][user][account]pending", "strict">;
		});

		it("preserves properties of groups sharing a name without repeating the name", () => {
			interface UserDetails extends DModeling.ObjectTagGroup<"user", {
				readonly name: string & DString.MinCharacters<3>;
				readonly active?: boolean;
			}> {}

			interface UserIdentifier extends DModeling.ObjectTagGroup<"user", { readonly id: 1 }> {}
			interface AccountDetails extends DModeling.ObjectTagGroup<"account", { readonly label?: string }> {}

			interface Pending extends DModeling.ObjectTagWithGroup<"pending", readonly [
				UserGroup,
				AccountGroup,
				readonly [
					UserDetails,
					CreationGroup,
					UserIdentifier,
					UserDetails,
					AccountDetails,
				],
			]> {}

			const name: Pending["name"] = DCommon.infer("Jane");
			const result = DModeling.createTaggedObjectFactory<Pending>("[user][account][creation]pending")({
				id: 1 as const,
				name,
				accountId: 2,
			});

			expect(result).toStrictEqual({
				id: 1,
				name: "Jane",
				accountId: 2,
				[DModeling.objectTagKind.runTimeKey]: "[user][account][creation]pending",
			});
			expect(result.active).toBeUndefined();
			expect(result.label).toBeUndefined();

			type _CheckResult = DCommon.ExpectType<typeof result, Pending, "strict">;
			type _CheckId = DCommon.ExpectType<typeof result.id, 1, "strict">;
			type _CheckName = DCommon.ExpectType<typeof result.name, string & DString.MinCharacters<3>, "strict">;
			type _CheckActive = DCommon.ExpectType<typeof result.active, boolean | undefined, "strict">;
			type _CheckLabel = DCommon.ExpectType<typeof result.label, string | undefined, "strict">;
		});

		it("supports empty tuples at every nesting level", () => {
			type Ready = DModeling.ObjectTagWithGroup<"ready", readonly [readonly [], [[], readonly []]]>;
			type _CheckReady = DCommon.ExpectType<Ready, DModeling.ObjectTag<"ready">, "strict">;
			const input = DModeling.taggedObject<Ready>("ready", {});

			expect(DModeling.getTagValue(input)).toBe("ready");
		});

		it("requires groups at every nesting level and known tuple positions", () => {
			// @ts-expect-error Nested tuples may only contain declared groups or other tuples.
			type _InvalidNestedGroup = DModeling.ObjectTagWithGroup<"pending", readonly [UserGroup, readonly [42]]>;
			type _CheckDynamicArray = DCommon.ExpectType<DModeling.GetTagValue<DModeling.ObjectTagWithGroup<"pending", readonly UserGroup[]>>, never, "strict">;
			type _CheckNestedDynamicArray = DCommon.ExpectType<DModeling.GetTagValue<DModeling.ObjectTagWithGroup<"pending", readonly [AccountGroup, readonly UserGroup[]]>>, never, "strict">;
		});
	});

	describe("ObjectTagWithGroup", () => {
		interface UserGroup extends DModeling.ObjectTagGroup<"user", {
			readonly id: number;
			readonly name: string & DString.MinCharacters<3>;
		}> {}

		interface AccountGroup extends DModeling.ObjectTagGroup<"account", {
			readonly id: number;
			readonly active?: boolean;
		}> {}

		interface CreationGroup extends DModeling.ObjectTagGroup<"creation"> {}

		it("adds a single group and its properties to a tag", () => {
			interface Pending extends DModeling.ObjectTagWithGroup<"pending", UserGroup> {
				readonly attempts: number;
			}

			const input = DModeling.taggedObject<Pending>("[user]pending", {
				id: 1,
				name: DCommon.infer("Jane"),
				attempts: 0,
			});
			const tag = DModeling.getTagValue(input);

			expect(input).toStrictEqual({
				id: 1,
				name: "Jane",
				attempts: 0,
				[DModeling.objectTagKind.runTimeKey]: "[user]pending",
			});
			expect(DModeling.hasTagGroup(input, "user")).toBe(true);

			type _CheckInput = DCommon.ExpectType<typeof input, Pending, "strict">;
			type _CheckTag = DCommon.ExpectType<typeof tag, "[user]pending", "strict">;
			type _CheckName = DCommon.ExpectType<typeof input.name, string & DString.MinCharacters<3>, "strict">;
		});

		it("combines properties and preserves the order of multiple readonly groups", () => {
			type Pending = DModeling.ObjectTagWithGroup<"pending", readonly [UserGroup, AccountGroup, CreationGroup]>;
			const input = DModeling.taggedObject<Pending>("[user][account][creation]pending", {
				id: 1,
				name: DCommon.infer("Jane"),
			});
			const tag = DModeling.getTagValue(input);

			expect(tag).toBe("[user][account][creation]pending");
			expect(input.id).toBe(1);
			expect(input.name).toBe("Jane");
			expect(input.active).toBeUndefined();
			expect(DModeling.hasTagGroup(input, "user")).toBe(true);
			expect(DModeling.hasTagGroup(input, "account")).toBe(true);
			expect(DModeling.hasTagGroup(input, "creation")).toBe(true);

			type _CheckTag = DCommon.ExpectType<typeof tag, "[user][account][creation]pending", "strict">;
			type _CheckId = DCommon.ExpectType<typeof input.id, number, "strict">;
			type _CheckActive = DCommon.ExpectType<typeof input.active, boolean | undefined, "strict">;
		});

		it("groups tags without requiring common properties", () => {
			interface Created extends DModeling.ObjectTagWithGroup<"created", CreationGroup> {
				readonly id: number;
			}

			interface Failed extends DModeling.ObjectTagWithGroup<"failed", CreationGroup> {
				readonly reason: string;
			}

			const created = DModeling.taggedObject<Created>("[creation]created", { id: 1 });
			const failed = DModeling.taggedObject<Failed>("[creation]failed", { reason: "missing" });
			const input: readonly (Created | Failed)[] = [created, failed];
			const result = DCommon.pipe(input, DArray.filter(DModeling.hasTagGroup("creation")));

			expect(result).toStrictEqual([created, failed]);

			type _CheckResult = DCommon.ExpectType<typeof result, readonly (Created | Failed)[], "strict">;
		});

		it("keeps the original tag when the group tuple is empty", () => {
			type Ready = DModeling.ObjectTagWithGroup<"ready", readonly []>;
			const input = DModeling.taggedObject<Ready>("ready", {});
			const tag = DModeling.getTagValue(input);

			expect(tag).toBe("ready");

			type _CheckTag = DCommon.ExpectType<typeof tag, "ready", "strict">;
		});

		it("accepts grouped tags in factories and structures", () => {
			interface Pending extends DModeling.ObjectTagWithGroup<"pending", readonly [UserGroup, AccountGroup]> {}

			const object = DModeling.taggedObject<Pending>("[user][account]pending", {
				id: 1,
				name: DCommon.infer("Jane"),
				active: true,
			});
			const factory = DModeling.createTaggedObjectFactory<Pending>("[user][account]pending");
			const structure = DModeling.createTaggedObject<Pending>("[user][account]pending")({
				id: DDataStructure.number(),
				name: DDataStructure.string([DDataStructure.minCharacters(3)]),
				active: DDataStructure.optional(DDataStructure.boolean()),
			});
			const result = factory({
				id: 1,
				name: DCommon.infer("Jane"),
				active: true,
			});

			expect(result).toStrictEqual(object);
			expect(structure.name).toBe("[user][account]pending");
			expect(DEither.unwrapByInformationOrThrow(structure.check(result), "check-success")).toStrictEqual(result);
			expect(DModeling.hasTagValue(result, "[user][account]pending")).toBe(true);
			expect(DModeling.hasTagGroup(result, "account")).toBe(true);

			type _CheckResult = DCommon.ExpectType<typeof result, Pending, "strict">;
			type _CheckStructure = DCommon.ExpectType<DDataStructure.StructureValue<typeof structure>, Pending, "strict">;
		});

		it("requires declared groups and the complete tag in group order", () => {
			type Pending = DModeling.ObjectTagWithGroup<"pending", UserGroup>;
			type MultipleGroups = DModeling.ObjectTagWithGroup<"pending", readonly [UserGroup, AccountGroup]>;

			// @ts-expect-error A group must be declared with ObjectTagGroup.
			type _InvalidGroup = DModeling.ObjectTagWithGroup<"pending", "user">;
			// @ts-expect-error Each group must be declared with ObjectTagGroup.
			type _InvalidGroups = DModeling.ObjectTagWithGroup<"pending", readonly [UserGroup, "account"]>;
			// @ts-expect-error A group name must be a string.
			type _InvalidName = DModeling.ObjectTagGroup<42>;
			const name: Pending["name"] = DCommon.infer("Jane");
			const properties = {
				id: 1,
				name,
			};

			// @ts-expect-error The tag must include the declared group.
			DModeling.taggedObject<Pending>("pending", properties);
			// @ts-expect-error Every declared group must appear in the tag.
			DModeling.taggedObject<MultipleGroups>("[user]pending", properties);
			// @ts-expect-error The tag must preserve the declared group order.
			DModeling.taggedObject<MultipleGroups>("[account][user]pending", properties);
		});

		it("requires the properties and constraints inherited from groups", () => {
			type Pending = DModeling.ObjectTagWithGroup<"pending", readonly [UserGroup, AccountGroup]>;
			const unconstrainedProperties = {
				id: 1,
				name: "Jane",
			};

			// @ts-expect-error Group properties must be objects.
			type _InvalidProperties = DModeling.ObjectTagGroup<"user", string>;
			// @ts-expect-error The id property inherited from the group is required.
			DModeling.taggedObject<Pending>("[user][account]pending", { name: DCommon.infer("Jane") });
			// @ts-expect-error The inherited name property must carry the group constraint.
			DModeling.taggedObject<Pending>("[user][account]pending", unconstrainedProperties);
		});
	});

	describe("hasTagGroup", () => {
		interface UserGroup extends DModeling.ObjectTagGroup<"user"> {}
		interface CreatedGroup extends DModeling.ObjectTagGroup<"created"> {}
		interface DeletedGroup extends DModeling.ObjectTagGroup<"deleted"> {}
		interface OrderGroup extends DModeling.ObjectTagGroup<"order"> {}

		interface UserCreated extends DModeling.ObjectTagWithGroup<"event", readonly [UserGroup, CreatedGroup]> {
			readonly id: 1;
		}

		interface UserDeleted extends DModeling.ObjectTagWithGroup<"event", readonly [DeletedGroup, UserGroup]> {
			readonly id: 2;
		}

		interface OrderCreated extends DModeling.ObjectTagWithGroup<"event", readonly [OrderGroup, CreatedGroup]> {
			readonly id: 3;
		}

		type Event = UserCreated | UserDeleted | OrderCreated;

		it.each([
			{
				input: DModeling.taggedObject<UserCreated>("[user][created]event", { id: 1 }) as Event,
				expected: true,
			},
			{
				input: DModeling.taggedObject<UserDeleted>("[deleted][user]event", { id: 2 }) as Event,
				expected: true,
			},
			{
				input: DModeling.taggedObject<OrderCreated>("[order][created]event", { id: 3 }) as Event,
				expected: false,
			},
		])("checks a declared group in $input", ({ input, expected }) => {
			const result = DModeling.hasTagGroup(input, "user");

			expect(result).toBe(expected);

			type _CheckResult = DCommon.ExpectType<typeof result, boolean, "strict">;
		});

		it("narrows both branches of a tagged union", () => {
			const input = DModeling.taggedObject<UserCreated>("[user][created]event", { id: 1 }) as Event;

			if (DModeling.hasTagGroup(input, "user")) {
				type _CheckInput = DCommon.ExpectType<typeof input, UserCreated | UserDeleted, "strict">;

				expect(input.id).toBe(1);
			} else {
				type _CheckInput = DCommon.ExpectType<typeof input, OrderCreated, "strict">;

				expect.fail("the user group should match");
			}
		});

		it("infers groups and narrows in a pipe", () => {
			const input = DModeling.taggedObject<OrderCreated>("[order][created]event", { id: 3 }) as Event;
			const result = DCommon.pipe(
				input,
				DCommon.when(
					DModeling.hasTagGroup("created"),
					(value) => {
						type _CheckValue = DCommon.ExpectType<typeof value, UserCreated | OrderCreated, "strict">;

						return value.id;
					},
				),
			);

			expect(result).toBe(3);

			type _CheckResult = DCommon.ExpectType<typeof result, 1 | 3 | UserDeleted, "strict">;
		});

		it("matches any of the selected groups", () => {
			const input = DModeling.taggedObject<UserCreated>("[user][created]event", { id: 1 }) as Event;

			if (DModeling.hasTagGroup(input, ["order", "user"])) {
				type _CheckInput = DCommon.ExpectType<typeof input, Event, "strict">;

				expect(input.id).toBe(1);
			} else {
				expect.fail("one of the selected groups should match");
			}

			expect(DModeling.hasTagGroup(input, ["order", "deleted"])).toBe(false);
			expect(DModeling.hasTagGroup(input, [])).toBe(false);
		});

		it("narrows a selection of groups in a pipe", () => {
			const input = DModeling.taggedObject<UserDeleted>("[deleted][user]event", { id: 2 }) as Event;
			const result = DCommon.pipe(
				input,
				DCommon.when(
					DModeling.hasTagGroup(["deleted", "order"]),
					(value) => {
						type _CheckValue = DCommon.ExpectType<typeof value, UserDeleted | OrderCreated, "strict">;

						return value.id;
					},
				),
			);

			expect(result).toBe(2);

			type _CheckResult = DCommon.ExpectType<typeof result, 2 | 3 | UserCreated, "strict">;
		});

		it("filters a tagged union by group", () => {
			const userCreated = DModeling.taggedObject<UserCreated>("[user][created]event", { id: 1 });
			const userDeleted = DModeling.taggedObject<UserDeleted>("[deleted][user]event", { id: 2 });
			const orderCreated = DModeling.taggedObject<OrderCreated>("[order][created]event", { id: 3 });
			const input: readonly Event[] = [userCreated, orderCreated, userDeleted];
			const result = DCommon.pipe(
				input,
				DArray.filter(DModeling.hasTagGroup("user")),
			);

			expect(result).toStrictEqual([userCreated, userDeleted]);

			type _CheckResult = DCommon.ExpectType<typeof result, readonly (UserCreated | UserDeleted)[], "strict">;
		});

		it("only extracts variants containing the exact group", () => {
			interface SuperUserGroup extends DModeling.ObjectTagGroup<"super-user"> {}
			interface SuperUser extends DModeling.ObjectTagWithGroup<"event", SuperUserGroup> {
				readonly id: 4;
			}

			const input = DModeling.taggedObject<SuperUser>("[super-user]event", { id: 4 }) as Event | SuperUser;

			if (DModeling.hasTagGroup(input, "user")) {
				type _CheckInput = DCommon.ExpectType<typeof input, UserCreated | UserDeleted, "strict">;

				expect.fail("the super-user group should not match user");
			} else {
				type _CheckInput = DCommon.ExpectType<typeof input, OrderCreated | SuperUser, "strict">;

				expect(input.id).toBe(4);
			}
		});

		it("keeps ungrouped variants in the negative branch of a mixed union", () => {
			interface Ungrouped extends DModeling.ObjectTag<"event"> {
				readonly reason: string;
			}

			const input = DModeling.taggedObject<Ungrouped>("event", { reason: "ungrouped" }) as Event | Ungrouped;

			if (DModeling.hasTagGroup(input, "user")) {
				type _CheckInput = DCommon.ExpectType<typeof input, UserCreated | UserDeleted, "strict">;

				expect.fail("an ungrouped variant should not match");
			} else {
				type _CheckInput = DCommon.ExpectType<typeof input, OrderCreated | Ungrouped, "strict">;

				expect(input).toStrictEqual(DModeling.taggedObject<Ungrouped>("event", { reason: "ungrouped" }));
			}
		});

		it("rejects group selection when no group can be inferred", () => {
			const ungrouped = DModeling.taggedObject<DModeling.ObjectTag<"event">>("event", {});
			const broad = ungrouped as DModeling.ObjectTag;
			const empty = DModeling.taggedObject<DModeling.ObjectTagWithGroup<"ready", readonly []>>("ready", {});

			// @ts-expect-error An ungrouped tag has no available groups.
			DModeling.hasTagGroup(ungrouped, "event");
			// @ts-expect-error An ungrouped tag also has no available groups in a pipe.
			DCommon.pipe(ungrouped, DModeling.hasTagGroup("user"));
			// @ts-expect-error A broad string tag does not establish any group membership.
			DModeling.hasTagGroup(broad, "user");
			// @ts-expect-error A broad string tag also has no inferred groups in a pipe.
			DCommon.pipe(broad, DModeling.hasTagGroup("user"));
			// @ts-expect-error An empty group tuple does not introduce any available groups.
			DModeling.hasTagGroup(empty, "user");
		});

		it("only accepts groups present in the input tag types", () => {
			const input = DModeling.taggedObject<UserCreated>("[user][created]event", { id: 1 }) as Event;

			// @ts-expect-error This group does not occur in the input union.
			DModeling.hasTagGroup(input, "missing");
			// @ts-expect-error The tag value outside brackets is not a group.
			DModeling.hasTagGroup(input, "event");
			// @ts-expect-error Groups are supplied without their brackets.
			DModeling.hasTagGroup(input, "[user]");
			// @ts-expect-error Every selected group must occur in the input union.
			DModeling.hasTagGroup(input, ["user", "missing"]);
			// @ts-expect-error The group must also exist when used in a pipe.
			DCommon.pipe(input, DModeling.hasTagGroup("missing"));
		});
	});

	describe("createObjectTagGroup", () => {
		it("creates a named group with its shape", () => {
			const empty = DModeling.createObjectTagGroup("event", {});
			const user = DModeling.createObjectTagGroup("user", {
				id: DDataStructure.number(),
				label: DDataStructure.optional(DDataStructure.string()),
			});

			type _CheckEmpty = DCommon.ExpectType<
				DModeling.GetObjectTagGroup<typeof empty>,
				DModeling.ObjectTagGroup<"event">,
				"strict"
			>;
			type _CheckUser = DCommon.ExpectType<
				DModeling.GetObjectTagGroup<typeof user>,
				DModeling.ObjectTagGroup<"user", {
					readonly id: number;
					readonly label?: string;
				}>,
				"strict"
			>;

			expect(empty).toStrictEqual({
				name: "event",
				shape: {},
			});
			expect(user.name).toBe("user");
			expect(user.shape.id).toBeDefined();
		});

		it("validates a declared group shape through the curried form", () => {
			interface UserGroup extends DModeling.ObjectTagGroup<"user", {
				readonly name: string & DString.MinCharacters<3>;
				readonly score: number | string;
				readonly active?: boolean;
			}> {}

			const shape = {
				name: DDataStructure.string([DDataStructure.minCharacters(3)]),
				score: DDataStructure.union([DDataStructure.number(), DDataStructure.string()]),
				active: DDataStructure.optional(DDataStructure.boolean()),
			};
			const group = DModeling.createObjectTagGroup<UserGroup>("user")(shape);

			type _CheckGroup = DCommon.ExpectType<
				DModeling.GetObjectTagGroup<typeof group>,
				UserGroup,
				"strict"
			>;
			type _CheckShape = DCommon.ExpectType<typeof group.shape, typeof shape, "strict">;

			expect(group).toStrictEqual({
				name: "user",
				shape,
			});
			expect(group.shape).toBe(shape);

			// @ts-expect-error The group name must match the declared group.
			DModeling.createObjectTagGroup<UserGroup>("account");
			const create = DModeling.createObjectTagGroup<UserGroup>("user");
			// @ts-expect-error The shape is required.
			create();
			const missingShape = { name: shape.name };
			// @ts-expect-error The score property is required.
			create(missingShape);
			const extraShape = {
				...shape,
				extra: DDataStructure.boolean(),
			};
			// @ts-expect-error Extra properties are rejected.
			create(extraShape);
			const narrowShape = {
				...shape,
				score: DDataStructure.number(),
			};
			// @ts-expect-error The full union must be represented.
			create(narrowShape);
			const unconstrainedShape = {
				...shape,
				name: DDataStructure.string(),
			};
			// @ts-expect-error The name constraint must be preserved.
			create(unconstrainedShape);
		});

		it("requires a shape for an empty declared group", () => {
			interface EventGroup extends DModeling.ObjectTagGroup<"event"> {}
			const create = DModeling.createObjectTagGroup<EventGroup>("event");
			const group = create({});

			type _CheckGroup = DCommon.ExpectType<DModeling.GetObjectTagGroup<typeof group>, EventGroup, "strict">;
			expect(group).toStrictEqual({
				name: "event",
				shape: {},
			});
			// @ts-expect-error Even an empty group requires an explicit shape.
			create();
		});
	});

	describe("createTaggedObjectWithGroup", () => {
		const user = DModeling.createObjectTagGroup("user", { id: DDataStructure.number() });
		const account = DModeling.createObjectTagGroup("account", { active: DDataStructure.boolean() });
		const event = DModeling.createObjectTagGroup("event", {});

		it("infers the tag and inherited properties of a single group", () => {
			const structure = DModeling.createTaggedObjectWithGroup("created", user, {
				name: DDataStructure.string(),
			});
			const value = structure.new({
				id: 1,
				name: "Jane",
			});

			type _CheckValue = DCommon.ExpectType<
				DDataStructure.StructureValue<typeof structure>,
				DModeling.ObjectTag<"[user]created"> & {
					readonly id: number;
					readonly name: string;
				},
				"strict"
			>;

			expect(structure.name).toBe("[user]created");
			expect(DModeling.getTagValue(value)).toBe("[user]created");
			expect(DEither.unwrapByInformationOrThrow(structure.check(value), "check-success")).toBe(value);
			expect(DEither.isLeft(structure.check(DModeling.taggedObject("[user]created", { name: "Jane" })))).toBe(true);
		});

		it("flattens nested groups and deduplicates names in first appearance order", () => {
			const groups = [event, [user, account], [], [event, [account, user]]] as const;
			const structure = DModeling.createTaggedObjectWithGroup("created", groups, {});
			const value = structure.new({
				id: 1,
				active: true,
			});

			type _CheckName = DCommon.ExpectType<typeof structure.name, "[event][user][account]created", "strict">;
			expect(structure.name).toBe("[event][user][account]created");
			expect(DEither.unwrapByInformationOrThrow(structure.check(value), "check-success")).toBe(value);
		});

		it("accepts empty group tuples", () => {
			const structure = DModeling.createTaggedObjectWithGroup("ready", [[], [[]]], {});
			type _CheckName = DCommon.ExpectType<typeof structure.name, "ready", "strict">;

			expect(structure.name).toBe("ready");
			expect(structure.new({})).toStrictEqual(DModeling.taggedObject("ready", {}));
		});

		it("creates a structure from a declared type without a pipe", () => {
			interface Created extends DModeling.ObjectTagWithGroup<"created", readonly [
				DModeling.GetObjectTagGroup<typeof user>,
				DModeling.GetObjectTagGroup<typeof account>,
			]> {
				readonly name: string & DString.MinCharacters<3>;
				readonly score: number | string;
			}
			const groups = [user, account] as const;
			const shape = {
				name: DDataStructure.string([DDataStructure.minCharacters(3)]),
				score: DDataStructure.union([DDataStructure.number(), DDataStructure.string()]),
			};
			const structure = DModeling.createTaggedObjectWithGroup<Created>("created")(groups, shape);
			const value = structure.new({
				id: 1,
				active: true,
				name: DCommon.infer("Jane"),
				score: 42,
			});

			type _CheckStructure = DCommon.ExpectType<typeof structure, DModeling.TaggedObjectStructure<Created>, "strict">;
			expect(structure.name).toBe("[user][account]created");
			expect(DEither.unwrapByInformationOrThrow(structure.check(value), "check-success")).toBe(value);

			const create = DModeling.createTaggedObjectWithGroup<Created>("created");
			// @ts-expect-error The suffix must match the declared tag.
			DModeling.createTaggedObjectWithGroup<Created>("updated");
			// @ts-expect-error Groups must match the declared order.
			create([account, user], shape);
			// @ts-expect-error All groups are required.
			create(user, shape);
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

		it("combines distinct properties from utility-created groups", () => {
			const identity = DModeling.createObjectTagGroup("identity", {
				userId: DDataStructure.number(),
			});
			const ownership = DModeling.createObjectTagGroup("ownership", {
				accountId: DDataStructure.number(),
			});

			type Created = DModeling.ObjectTagWithGroup<"created", readonly [
				DModeling.GetObjectTagGroup<typeof identity>,
				DModeling.GetObjectTagGroup<typeof ownership>,
			]>;

			const value = DModeling.taggedObject<Created>("[identity][ownership]created", {
				userId: 1,
				accountId: 2,
			});

			type _CheckValue = DCommon.ExpectType<
				typeof value,
				Created,
				"strict"
			>;
			type _CheckUserId = DCommon.ExpectType<typeof value.userId, number, "strict">;
			type _CheckAccountId = DCommon.ExpectType<typeof value.accountId, number, "strict">;

			expect(value).toStrictEqual({
				userId: 1,
				accountId: 2,
				[DModeling.objectTagKind.runTimeKey]: "[identity][ownership]created",
			});
		});

		it("composes property names inherited from Object.prototype", () => {
			const group = DModeling.createObjectTagGroup("object", {
				constructor: DDataStructure.number(),
			});
			const structure = DModeling.createTaggedObjectWithGroup("created", group, {});
			const value = structure.new({ constructor: 42 });

			expect(value.constructor).toBe(42);
			expect(structure.definition.inner.definition.shape.constructor).toBe(group.shape.constructor);
		});

		it("merges group shapes in order and applies the object shape last", () => {
			const first = DModeling.createObjectTagGroup("user", {
				name: DDataStructure.number(),
				active: DDataStructure.number(),
			});
			const second = DModeling.createObjectTagGroup("user", {
				name: DDataStructure.boolean(),
				active: DDataStructure.boolean(),
			});
			const shape = { name: DDataStructure.string() };
			const structure = DModeling.createTaggedObjectWithGroup("created", [first, second], shape);
			const value = structure.new({
				name: "Jane",
				active: true,
			});

			type _CheckValue = DCommon.ExpectType<
				DDataStructure.StructureValue<typeof structure>,
				DModeling.ObjectTag<"[user]created"> & {
					readonly name: string;
					readonly active: boolean;
				},
				"strict"
			>;
			expect(structure.name).toBe("[user]created");
			expect(structure.definition.inner.definition.shape.name).toBe(shape.name);
			expect(structure.definition.inner.definition.shape.active).toBe(second.shape.active);
			expect(DEither.unwrapByInformationOrThrow(structure.check(value), "check-success")).toBe(value);
			expect(first.shape.name.definition.constraints).toHaveLength(0);
		});
	});
});
