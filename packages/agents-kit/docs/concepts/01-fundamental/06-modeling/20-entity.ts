/**
 * @title Entités métier et hydratation.
 *
 * Déclarer les propriétés métier, hydrater les données externes et mettre à jour les valeurs typées.
 */
import * as DEither from "@duplojs/lang/either";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DModeling from "@duplojs/lang/modeling";
import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";
import type * as DString from "@duplojs/lang/string";
import type * as DNumber from "@duplojs/lang/number";

/*
Une Entity représente un objet métier doté d’une identité explicite.
Ses valeurs primitives sont définies par des NewType qui associent un sens métier
et des contraintes à leur représentation. Des collections, objets imbriqués,
autres Entity ou TaggedObject peuvent également composer la shape.
*/
export namespace User {
	// Le namespace regroupe l'entité et préfixe ses NewTypes : User + Id donne UserId.
	const namespace = DModeling.createEntityNamespace("User");

	export const Id = namespace.createNewType(
		"Id",
		DDataStructure.string(),
		[DDataStructure.uuid()],
	);
	export type Id = DDataStructure.StructureValue<typeof Id>;
	type _CheckId = DCommon.ExpectType<Id, string & DModeling.NewType<"UserId", DString.Uuid>, "strict">;

	export const Age = namespace.createNewType(
		"Age",
		DDataStructure.number(),
		[
			DDataStructure.integer(),
			DDataStructure.positive(),
		],
	);
	export type Age = DDataStructure.StructureValue<typeof Age>;
	type _CheckAge = DCommon.ExpectType<
		Age,
		number & DModeling.NewType<"UserAge", DNumber.Integer | DNumber.Positive>,
		"strict"
	>;

	export const Name = namespace.createNewType(
		"Name",
		DDataStructure.string(),
		[
			DDataStructure.trimmed(),
			DDataStructure.minCharacters(3),
			DDataStructure.maxCharacters(45),
		],
	);
	export type Name = DDataStructure.StructureValue<typeof Name>;
	type _CheckName = DCommon.ExpectType<
		Name,
		string & DModeling.NewType<"UserName", DString.Trimmed | DString.MinCharacters<3> | DString.MaxCharacters<45>>,
		"strict"
	>;

	export const Tag = namespace.createNewType(
		"Tag",
		DDataStructure.string(),
		[
			DDataStructure.trimmed(),
			DDataStructure.minCharacters(2),
			DDataStructure.maxCharacters(20),
		],
	);
	export type Tag = DDataStructure.StructureValue<typeof Tag>;
	type _CheckTag = DCommon.ExpectType<Tag, string & DModeling.NewType<"UserTag", DString.Trimmed | DString.MinCharacters<2> | DString.MaxCharacters<20>>, "strict">;

	// L'entité est ensuite déclarée à partir de ses différentes propriétés.
	//
	export const Entity = namespace.createEntity(
		() => ({
			id: Id,
			age: Age,
			name: Name,
			tags: DDataStructure.array(Tag),
		}),
	);
	export type Entity = DDataStructure.StructureValue<typeof Entity>;
	type _CheckEntity = DCommon.ExpectType<Entity, DModeling.Entity<"User"> & {
		readonly id: Id;
		readonly age: Age;
		readonly name: Name;
		readonly tags: readonly Tag[];
	}, "strict">;
}

// map hydrate les données externes (primitives sans NewTypes ni contraintes).
// Il vérifie les contraintes ; l'Either conserve les refus de validation.

const maybeMapUser = User.Entity.map({
	id: "invalid-id",
	name: "SuperName",
	age: 12,
	tags: ["superTag"],
});
type _CheckMaybeMapUser = DCommon.ExpectType<typeof maybeMapUser, DEither.Left<"async-error", DDataStructure.ErrorPromise> | DEither.Left<"map-error", DDataStructure.Error> | DEither.Right<"map-success", User.Entity>, "strict">;

// decodeMap décode d'abord la représentation des codecs : ici, age arrive en string.

const maybeDecodeMapUser = User.Entity.decodeMap(DDataStructure.codecsString, {
	id: "550e8400-e29b-41d4-a716-446655440000",
	name: "SuperName",
	age: DCommon.cast("12"),
	tags: ["superTag"],
});
type _CheckMaybeDecodeMapUser = DCommon.ExpectType<typeof maybeDecodeMapUser, DEither.Left<"async-error", DDataStructure.ErrorPromise> | DEither.Left<"map-error", DDataStructure.Error> | DEither.Right<"map-success", User.Entity>, "strict">;

// new assemble les propriétés déjà typées, sans les valider.
// Ici, map valide chaque NewType ; group les réunit, puis rightPipe conserve le Success.

const maybeUser = DEither.rightPipe(
	DEither.group({
		id: User.Id.map("550e8400-e29b-41d4-a716-446655440000"),
		name: User.Name.map("SuperName"),
		age: User.Age.map(24),
		tags: DEither.rightPipe(
			User.Tag.map("superTag"),
			DArray.coalescing,
		),
	}),
	User.Entity.new,
);
type _CheckMaybeUser = DCommon.ExpectType<typeof maybeUser, DEither.Left<"async-error", DDataStructure.ErrorPromise> | DEither.Left<"map-error", DDataStructure.Error> | DEither.Success<DModeling.Entity<"User"> & {
	readonly id: User.Id;
	readonly name: User.Name;
	readonly age: User.Age;
	readonly tags: readonly [User.Tag];
}>, "strict">;

declare const user: User.Entity;
declare const maybeAge: User.Age | undefined;

const updatedUser = User.Entity.update(
	user,
	{
		age: maybeAge,
	},
);
type _CheckUpdatedUser = DCommon.ExpectType<typeof updatedUser, User.Entity, "strict">;

// update reconstruit l'entité sans validation : les remplacements sont déjà typés.
// Si maybeAge vaut undefined, user.age est conservé (contrairement à un spread).

// Les NewTypes offrent aussi map/decodeMap ; asyncMap/asyncDecodeMap attendent les validations asynchrones.
