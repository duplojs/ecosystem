/**
 * @title Discrimination selon le fait courant.
 *
 * Choisir une branche selon la Fact portée par une valeur et accéder aux données du fait.
 */
import * as DCommon from "@duplojs/lang/common";
import * as DModeling from "@duplojs/lang/modeling";
import * as DPattern from "@duplojs/lang/pattern";

// Une Fact appliquée à une entité y conserve son nom et sa payload.
// La sélection porte sur ce fait courant, même lorsque toutes les variantes sont la même Entity.
interface UserCreatedFact extends DModeling.Fact<
	"UserCreated",
	{
		name: string;
	}
> {}

interface UserDeletedFact extends DModeling.Fact<
	"UserDeleted",
	{
		reason: string;
	}
> {}

type UserCreated = (
	& DModeling.Entity<"User">
	& {
		readonly id: string;
	}
	& UserCreatedFact
);

type UserDeleted = (
	& DModeling.Entity<"User">
	& {
		readonly id: string;
	}
	& UserDeletedFact
);

type User =
	| UserCreated
	| UserDeleted;

declare const user: User;

// Sélection exhaustive par identité ; chaque callback reçoit la variante précise.
// La payload se lit avec factKind, en forme directe comme curifiée.

const matchedFact = DPattern.matchWithFact(
	user,
	{
		UserCreated: (createdUser) => {
			type _CheckCreatedUser = DCommon.ExpectType<typeof createdUser, UserCreated, "strict">;
			return DModeling.factKind.getValue(createdUser).payload.name;
		},

		UserDeleted: (deletedUser) => {
			type _CheckDeletedUser = DCommon.ExpectType<typeof deletedUser, UserDeleted, "strict">;
			return DModeling.factKind.getValue(deletedUser).payload.reason.length;
		},
	},
);
type _CheckMatchedFactLine59 = DCommon.ExpectType<
	typeof matchedFact,
	string | number,
	"strict"
>;

// Forme curifiée : une nouvelle variante impose son handler ; une clé étrangère est refusée.

const matchedFactInPipe = DCommon.pipe(
	user,
	DPattern.matchWithFact({
		UserCreated: (createdUser) => {
			type _CheckCreatedUser = DCommon.ExpectType<typeof createdUser, UserCreated, "strict">;
			return DModeling.factKind.getValue(createdUser).payload.name;
		},

		UserDeleted: (deletedUser) => {
			type _CheckDeletedUser = DCommon.ExpectType<typeof deletedUser, UserDeleted, "strict">;
			return DModeling.factKind.getValue(deletedUser).payload.reason.length;
		},
	}),
);
type _CheckMatchedFactInPipeLine86 = DCommon.ExpectType<
	typeof matchedFactInPipe,
	string | number,
	"strict"
>;

// Sélection partielle : otherwise reçoit seulement les variantes non prises en charge.

const matchedFactOtherwise = DPattern.matchWithFactOtherwise(
	user,
	{
		UserCreated: (createdUser) => {
			type _CheckCreatedUser = DCommon.ExpectType<typeof createdUser, UserCreated, "strict">;
			return DModeling.factKind.getValue(createdUser).payload.name;
		},
	},
	(deletedUser) => {
		type _CheckDeletedUser = DCommon.ExpectType<typeof deletedUser, UserDeleted, "strict">;
		return deletedUser;
	},
);
type _CheckMatchedFactOtherwiseLine108 = DCommon.ExpectType<
	typeof matchedFactOtherwise,
	string | UserDeleted,
	"strict"
>;

// Même règle en pipe : le type de otherwise suit exactement les handlers déjà présents.

const matchedFactOtherwiseInPipe = DCommon.pipe(
	user,
	DPattern.matchWithFactOtherwise(
		{
			UserCreated: (createdUser) => {
				type _CheckCreatedUser = DCommon.ExpectType<typeof createdUser, UserCreated, "strict">;
				return DModeling.factKind.getValue(createdUser).payload.name;
			},
		},
		(deletedUser) => {
			type _CheckDeletedUser = DCommon.ExpectType<typeof deletedUser, UserDeleted, "strict">;
			return deletedUser;
		},
	),
);
type _CheckMatchedFactOtherwiseInPipeLine128 = DCommon.ExpectType<
	typeof matchedFactOtherwiseInPipe,
	string | UserDeleted,
	"strict"
>;
