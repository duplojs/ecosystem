/**
 * @title Manipuler les variables d'environnement
 *
 * Chargement de sources d'environnement, validation par `DataStructure` et
 * obtention d'une configuration typée.
 */
import * as DSCommon from "@duplojs/server/common";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DCommon from "@duplojs/lang/common";
import type * as DNumber from "@duplojs/lang/number";
import type * as DString from "@duplojs/lang/string";

// `environmentVariableOrThrow` est adaptée au démarrage d'une application :
// une configuration invalide interrompt directement l'initialisation.
const envs = await DSCommon.environmentVariableOrThrow(
	{
		host: DDataStructure.literal(["0.0.0.0", "127.0.0.1", "localhost"]),
		port: DDataStructure.number([
			DDataStructure.integer(),
			DDataStructure.greaterThanOrEqual(1),
			DDataStructure.lessThanOrEqual(65535),
		]),
		name: DDataStructure.string(),
		ENVIRONMENT: DDataStructure.literal(["DEV", "PROD"]),
		DATABASE_URL: DDataStructure.string([DDataStructure.url()]),
	},
	{
		// Fichiers `.env` à lire en plus des variables déjà présentes
		// dans l'environnement du runtime.
		includedEnvironmentFiles: [DCommon.infer(".env"), DCommon.infer(".env.local")],

		// `false` garde la priorité aux valeurs déjà présentes.
		// `true` autorise les fichiers à remplacer ces valeurs.
		override: false,

		// `true` renvoie la configuration validée sans réécrire
		// `process.env` ou `Deno.env`.
		justRead: true,
	},
);
type _CheckEnvs = DCommon.ExpectType<
	typeof envs,
	{
		readonly host: "0.0.0.0" | "127.0.0.1" | "localhost";
		readonly name: string;
		readonly port: number & DNumber.Integer & DNumber.GreaterThanOrEqual<1> & DNumber.LessThanOrEqual<65535>;
		readonly ENVIRONMENT: "DEV" | "PROD";
		readonly DATABASE_URL: string & DString.Url;
	},
	"strict"
>;

// Dans une fonction réutilisable, transmettre les branches decode-success/decode-error/erreur de lecture.
export function loadConfiguration() {
	return DSCommon.environmentVariable({ PORT: DDataStructure.number() }, { justRead: true });
}

/*
OrThrow lève EnvironmentVariableError sur chargement/décodage invalide : décision du point d'entrée.
Un fichier indiqué est requis. override=false privilégie les sources précédentes ; true, les suivantes,
dans l'ordre des fichiers. Sans justRead, le succès répercute les valeurs sur l'environnement du runtime.
Pour file/folder, fournir codecs: DSDataStructure.codecsString (../10-file/40-structures.ts).
*/
