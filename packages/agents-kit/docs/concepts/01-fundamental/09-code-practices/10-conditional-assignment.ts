/**
 * @title Affecter une valeur selon plusieurs conditions.
 *
 * Utiliser justExec pour initialiser une constante avec le résultat de branches locales.
 */
import * as DCommon from "@duplojs/lang/common";

declare const account: {
	blocked: boolean;
	verified: boolean;
};

// La fonction locale est exécutée immédiatement. Chaque branche retourne sa valeur,
// sans let initialisé à undefined puis réaffecté dans les if.
const access = DCommon.justExec(() => {
	if (account.blocked) {
		return "denied";
	}

	if (account.verified) {
		return "full";
	}

	return "limited";
});

// Le retour final couvre le cas restant : undefined ne fait pas partie du résultat.
type _CheckAccess = DCommon.ExpectType<
	typeof access,
	"denied" | "full" | "limited",
	"strict"
>;
