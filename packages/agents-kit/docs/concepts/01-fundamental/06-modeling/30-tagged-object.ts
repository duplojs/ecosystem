/**
 * @title Objets taggés et unions discriminées.
 *
 * Identité transportable, distinction des formes d’un objet et hydratation des données brutes.
 */
import * as DCommon from "@duplojs/lang/common";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DModeling from "@duplojs/lang/modeling";
import * as DPattern from "@duplojs/lang/pattern";
import * as DEither from "@duplojs/lang/either";

// createTaggedObject fournit l'identité, sans choisir une propriété discriminante type ou kind.
const EmailNotification = DModeling.createTaggedObject(
	"EmailNotification",
	{
		email: DDataStructure.string(),
		subject: DDataStructure.string(),
	},
);
type EmailNotification = DDataStructure.StructureValue<typeof EmailNotification>;
type _CheckEmailNotification = DCommon.ExpectType<
	EmailNotification,
	DModeling.ObjectTag<"EmailNotification"> & {
		readonly email: string;
		readonly subject: string;
	},
	"strict"
>;

// Les propriétés acceptent directement des DataStructures, sans imposer des NewTypes comme Entity.
const SmsNotification = DModeling.createTaggedObject(
	"SmsNotification",
	{
		phone: DDataStructure.string(),
		message: DDataStructure.string(),
		attempts: DDataStructure.number(),
	},
);
type SmsNotification = DDataStructure.StructureValue<typeof SmsNotification>;
type _CheckSmsNotification = DCommon.ExpectType<SmsNotification, DModeling.ObjectTag<"SmsNotification"> & {
	readonly phone: string;
	readonly message: string;
	readonly attempts: number;
}, "strict">;

// Plusieurs `TaggedObject` peuvent former une union discriminée.

// Leur identité permet de retrouver précisément la forme correspondante
// sans ajouter manuellement une propriété discriminante au modèle.
type Notification =
	| EmailNotification
	| SmsNotification;

declare const notification: Notification;

// `matchWithTaggedObject` discrimine directement l'union à partir du tag.
//
// Chaque callback reçoit la forme exacte associée à son identité.
const destination = DPattern.matchWithTaggedObject(
	notification,
	{
		EmailNotification: (emailNotification) => emailNotification.email,
		SmsNotification: (smsNotification) => smsNotification.phone,
	},
);
type _CheckDestination = DCommon.ExpectType<typeof destination, string, "strict">;

// L'identité peut également être récupérée directement.
//
const notificationType = DModeling.getTagValue(notification);
type _CheckNotificationType = DCommon.ExpectType<
	typeof notificationType,
	"EmailNotification" | "SmsNotification",
	"strict"
>;

// `hasTagValue` permet de tester une identité et affine simultanément
// le type de la valeur.

// Dans cette branche, `notification` est précisément un `EmailNotification`.
if (DModeling.hasTagValue(notification, "EmailNotification")) {
	type _CheckEmailBranch = DCommon.ExpectType<typeof notification, EmailNotification, "strict">;
	const subject = notification.subject;
	type _CheckSubject = DCommon.ExpectType<typeof subject, string, "strict">;
}

// `new` est utilisé lorsque les propriétés possèdent déjà le typage attendu.

// Il construit le `TaggedObject` et lui associe son identité.
const emailNotification = EmailNotification.new({
	email: "user@example.com",
	subject: "Account created",
});
type _CheckEmailNotificationValue = DCommon.ExpectType<typeof emailNotification, EmailNotification, "strict">;

// check/is/encode/decode attendent déjà le tag ; une donnée externe brute ne le possède généralement pas.
declare const externalEmailNotification: {
	email: string;
	subject: string;
};

// map accepte les primitives externes, ajoute le tag et valide structure et contraintes.
// Son Either expose la donnée métier hydratée ou le refus.

const maybeEmailNotification = EmailNotification.map(
	externalEmailNotification,
);
type _CheckMaybeEmailNotificationLine121 = DCommon.ExpectType<
	typeof maybeEmailNotification,
	DEither.Left<"async-error", DDataStructure.ErrorPromise>
| DEither.Left<"map-error", DDataStructure.Error>
| DEither.Right<"map-success", EmailNotification>,
	"strict"
>;

// La sérialisation conserve le tag : traverser un service ne demande pas une nouvelle hydratation.
const mappedEmailNotification = DCommon.pipe(
	EmailNotification.map({
		email: "user@example.com",
		subject: "Account created",
	}),
	DEither.unwrapRight,
);
type _CheckMappedEmailNotification = DCommon.ExpectType<
	typeof mappedEmailNotification,
	DEither.Left<"async-error", DDataStructure.ErrorPromise>
		| DEither.Left<"map-error", DDataStructure.Error>
		| DModeling.ObjectTag<"EmailNotification"> & {
			readonly email: string;
			readonly subject: string;
		},
	"strict"
>;

// decodeMap décode avant de mapper : attempts arrive ici en string et devient number.

const maybeSmsNotification = SmsNotification.decodeMap(
	DDataStructure.codecsString,
	{
		phone: "+33600000000",
		message: "Account created",
		attempts: DCommon.cast("1"),
	},
);
type _CheckMaybeSmsNotificationLine155 = DCommon.ExpectType<
	typeof maybeSmsNotification,
	DEither.Left<"async-error", DDataStructure.ErrorPromise>
| DEither.Left<"map-error", DDataStructure.Error>
| DEither.Right<"map-success", SmsNotification>,
	"strict"
>;

// update conserve l'identité et les propriétés absentes du patch ; undefined n'écrase pas une valeur.
const updatedSmsNotification = SmsNotification.update(
	SmsNotification.new({
		phone: "+33600000000",
		message: "Account created",
		attempts: 1,
	}),
	{
		attempts: 2,
	},
);

// Les variantes `asyncMap` et `asyncDecodeMap` permettent la même
// hydratation lorsqu'une structure contient des traitements asynchrones.
