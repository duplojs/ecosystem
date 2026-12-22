/**
 * @title Currification et composition avec pipe.
 *
 * Configurer les opérations avant de recevoir la donnée et enchaîner ses transformations.
 */
import * as DCommon from "@duplojs/lang/common";
import * as DArray from "@duplojs/lang/array";
import * as DString from "@duplojs/lang/string";

// Forme directe : donnée puis configuration.
const directTags = DString.split("a,b", ",");

// Forme curifiée : configuration dans le pipe, donnée transmise par celui-ci.
const pipedTags = DCommon.pipe(
	"a,b",
	DString.split(","),
);

/*
Si la fonction retournée n'a pas ses propres génériques, la configuration fixe ses types,
même si la surcharge extérieure est générique.
L'écrire dans pipe/asyncPipe fournit le contexte d'inférence ; une variable préparée
ne le récupère pas ensuite. Ne pas compenser avec génériques, annotations ou casts.
*/
const normalizedTags = DCommon.pipe(
	" TypeScript, DuploJS, Functional " as const,
	// Configure le séparateur ; pipe fournit ensuite la chaîne.
	DString.split(","),
	// Configure la transformation ; pipe fournit le tableau.
	DArray.map(DString.trim),
	DArray.filter(DString.isNotEmpty),
	DArray.map(DString.toLowerCase),
);
type _CheckNormalizedTags = DCommon.ExpectType<
	typeof normalizedTags,
	readonly (Lowercase<string> & DString.MinCharacters<1>)[] & DArray.MaxElements<3>,
	"strict"
>;
// Résultat : ["typescript", "duplojs", "functional"].
// Chaque étape reçoit la sortie précédente ; les types suivent ces transformations.
// On peut ajouter, retirer ou réordonner les étapes sans restructurer le traitement.

// Privilégier les fonctions DuploJS et pipe pour plusieurs transformations, ou un traitement amené à évoluer.
// Un argument par ligne, même avec une seule étape ; voir aussi 30-async-pipe.ts.
