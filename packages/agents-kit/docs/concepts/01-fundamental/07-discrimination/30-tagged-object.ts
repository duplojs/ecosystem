/**
 * @title Discrimination des objets par tag.
 *
 * Identifier la forme d’un objet par son tag et traiter tout ou partie de l’union.
 */
import * as DCommon from "@duplojs/lang/common";
import type * as DModeling from "@duplojs/lang/modeling";
import * as DPattern from "@duplojs/lang/pattern";

// Le tag fait partie de la donnée et identifie chaque TaggedObject.
// Le matcher l’utilise pour distinguer les variantes indépendamment de leurs propriétés.
interface EmailNotification extends DModeling.ObjectTag<"EmailNotification"> {
	readonly email: string;
	readonly subject: string;
}

interface SmsNotification extends DModeling.ObjectTag<"SmsNotification"> {
	readonly phone: string;
	readonly message: string;
}

type Notification =
	| EmailNotification
	| SmsNotification;

declare const notification: Notification;

// Sélection exhaustive par identité ; chaque callback reçoit la variante précise.

const matchedNotification = DPattern.matchWithTaggedObject(
	notification,
	{
		EmailNotification: (emailNotification) => {
			type _CheckEmailNotification = DCommon.ExpectType<typeof emailNotification, EmailNotification, "strict">;
			return emailNotification.email;
		},

		SmsNotification: (smsNotification) => {
			type _CheckSmsNotification = DCommon.ExpectType<typeof smsNotification, SmsNotification, "strict">;
			return smsNotification.phone;
		},
	},
);
type _CheckMatchedNotificationLine38 = DCommon.ExpectType<
	typeof matchedNotification,
	string,
	"strict"
>;

// Forme curifiée : une nouvelle variante impose son handler ; une clé étrangère est refusée.

const matchedNotificationInPipe = DCommon.pipe(
	notification,
	DPattern.matchWithTaggedObject({
		EmailNotification: (emailNotification) => {
			type _CheckEmailNotification = DCommon.ExpectType<typeof emailNotification, EmailNotification, "strict">;
			return emailNotification.email;
		},

		SmsNotification: (smsNotification) => {
			type _CheckSmsNotification = DCommon.ExpectType<typeof smsNotification, SmsNotification, "strict">;
			return smsNotification.phone;
		},
	}),
);
type _CheckMatchedNotificationInPipeLine61 = DCommon.ExpectType<
	typeof matchedNotificationInPipe,
	string,
	"strict"
>;

// Sélection partielle : otherwise reçoit seulement les variantes non prises en charge.

const matchedNotificationOtherwise = DPattern.matchWithTaggedObjectOtherwise(
	notification,
	{
		EmailNotification: (emailNotification) => {
			type _CheckEmailNotification = DCommon.ExpectType<typeof emailNotification, EmailNotification, "strict">;
			return emailNotification.email;
		},
	},
	(smsNotification) => {
		type _CheckSmsNotification = DCommon.ExpectType<typeof smsNotification, SmsNotification, "strict">;
		return smsNotification.phone;
	},
);
type _CheckMatchedNotificationOtherwiseLine79 = DCommon.ExpectType<
	typeof matchedNotificationOtherwise,
	string,
	"strict"
>;

// Même règle en pipe : le type de otherwise suit exactement les handlers déjà présents.

const matchedNotificationOtherwiseInPipe = DCommon.pipe(
	notification,
	DPattern.matchWithTaggedObjectOtherwise(
		{
			EmailNotification: (emailNotification) => {
				type _CheckEmailNotification = DCommon.ExpectType<typeof emailNotification, EmailNotification, "strict">;
				return emailNotification.email;
			},
		},
		(smsNotification) => {
			type _CheckSmsNotification = DCommon.ExpectType<typeof smsNotification, SmsNotification, "strict">;
			return smsNotification.phone;
		},
	),
);
type _CheckMatchedNotificationOtherwiseInPipeLine95 = DCommon.ExpectType<
	typeof matchedNotificationOtherwiseInPipe,
	string,
	"strict"
>;
