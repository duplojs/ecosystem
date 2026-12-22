/**
 * @title Discrimination des entités par identité.
 *
 * Sélection exhaustive ou partielle selon le nom métier, avec typage précis des branches.
 */
import * as DCommon from "@duplojs/lang/common";
import type * as DModeling from "@duplojs/lang/modeling";
import * as DPattern from "@duplojs/lang/pattern";

// Une Entity porte une identité associée à son nom. Le matcher utilise cette identité,
// sans devoir déduire le cas à partir de la forme de l’objet ou de ses propriétés.
interface User extends DModeling.Entity<"User"> {
	readonly id: string;
	readonly name: string;
}

interface Admin extends DModeling.Entity<"Admin"> {
	readonly id: string;
	readonly permissions: readonly string[];
}

type Entity =
	| User
	| Admin;

declare const entity: Entity;

// Sélection exhaustive par identité ; chaque callback reçoit la variante précise.

const matchedEntity = DPattern.matchWithEntity(
	entity,
	{
		User: (user) => {
			type _CheckUser = DCommon.ExpectType<typeof user, User, "strict">;
			return user.name;
		},

		Admin: (admin) => {
			type _CheckAdmin = DCommon.ExpectType<typeof admin, Admin, "strict">;
			return admin.permissions.length;
		},
	},
);
type _CheckMatchedEntityLine37 = DCommon.ExpectType<
	typeof matchedEntity,
	string | number,
	"strict"
>;

// Forme curifiée : une nouvelle variante impose son handler ; une clé étrangère est refusée.

const matchedEntityInPipe = DCommon.pipe(
	entity,
	DPattern.matchWithEntity({
		User: (user) => {
			type _CheckUser = DCommon.ExpectType<typeof user, User, "strict">;
			return user.name;
		},

		Admin: (admin) => {
			type _CheckAdmin = DCommon.ExpectType<typeof admin, Admin, "strict">;
			return admin.permissions.length;
		},
	}),
);
type _CheckMatchedEntityInPipeLine60 = DCommon.ExpectType<
	typeof matchedEntityInPipe,
	string | number,
	"strict"
>;

// Sélection partielle : otherwise reçoit seulement les variantes non prises en charge.

const matchedEntityOtherwise = DPattern.matchWithEntityOtherwise(
	entity,
	{
		User: (user) => {
			type _CheckUser = DCommon.ExpectType<typeof user, User, "strict">;
			return user.name;
		},
	},
	(admin) => {
		type _CheckAdmin = DCommon.ExpectType<typeof admin, Admin, "strict">;
		return admin.permissions.length;
	},
);
type _CheckMatchedEntityOtherwiseLine78 = DCommon.ExpectType<
	typeof matchedEntityOtherwise,
	string | number,
	"strict"
>;

// Même règle en pipe : le type de otherwise suit exactement les handlers déjà présents.

const matchedEntityOtherwiseInPipe = DCommon.pipe(
	entity,
	DPattern.matchWithEntityOtherwise(
		{
			User: (user) => {
				type _CheckUser = DCommon.ExpectType<typeof user, User, "strict">;
				return user.name;
			},
		},
		(admin) => {
			type _CheckAdmin = DCommon.ExpectType<typeof admin, Admin, "strict">;
			return admin.permissions.length;
		},
	),
);
type _CheckMatchedEntityOtherwiseInPipeLine94 = DCommon.ExpectType<
	typeof matchedEntityOtherwiseInPipe,
	string | number,
	"strict"
>;
