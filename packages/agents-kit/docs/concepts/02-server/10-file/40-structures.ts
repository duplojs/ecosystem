/**
 * @title Décoder un chemin en fichier existant de taille bornée.
 *
 * Le codec construit l'interface ; les contraintes consultent le disque.
 */
import * as DSDataStructure from "@duplojs/server/dataStructure";
import type * as DSFile from "@duplojs/server/file";
import type * as DDataStructure from "@duplojs/lang/dataStructure";
import type * as DCommon from "@duplojs/lang/common";

const inputFile = DSDataStructure.file([
	DSDataStructure.fileExist(),
	DSDataStructure.size({ max: "1mb" }),
]);

type _CheckValue = DCommon.ExpectType<
	DDataStructure.StructureValue<typeof inputFile>,
	DSFile.FileInterface,
	"strict"
>;

export function decodeInputFile(value: unknown) {
	// Retourne decode-success avec l'interface, ou decode-error.
	// Une simple string n'est pas la valeur déjà décodée du contrat.
	return inputFile.asyncDecode(DSDataStructure.codecsString, value);
}

// Une interface déjà construite se vérifie ; un objet { path } ou un File natif ne suffit pas.
declare const file: DSFile.FileInterface;
const checkedFile = await inputFile.asyncCheck(file);

const inputFolder = DSDataStructure.folder([DSDataStructure.folderExist()]);
const decodedFolder = await inputFolder.asyncDecode(DSDataStructure.codecsString, "resources");

// Sans contrainte d'existence, le codec construit seulement la référence, sans inspection du disque.
const reference = await DSDataStructure.file().asyncDecode(DSDataStructure.codecsString, "report.txt");

/*
fileExist/folderExist vérifient la nature ; size borne les octets : ces I/O exigent asyncCheck/asyncDecode.
codecsJson transporte aussi les interfaces par leur chemin. L'état peut changer après validation :
traiter les erreurs des I/O suivantes. Le MIME vient de l'extension, pas des octets.
Pour valider le contenu, lire le texte/JSON puis vérifier sa structure (10-manipulation.ts).
*/
