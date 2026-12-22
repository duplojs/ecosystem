/**
 * @title DCommon.simpleClone
 *
 * Copier récursivement les objets simples et les tableaux ordinaires en conservant les autres instances.
 */
import * as DCommon from "@duplojs/lang/common";

const source = { value: "done" };
const result = DCommon.simpleClone(source);

// La copie conserve le type de la valeur clonée.
type _CheckResult = DCommon.ExpectType<typeof result, typeof source, "strict">;
