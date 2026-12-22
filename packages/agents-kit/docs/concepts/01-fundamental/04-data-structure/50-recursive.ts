/**
 * @title Contrats de données récursifs.
 *
 * Références différées et cohérence entre un type déclaré et sa structure runtime.
 */
import * as DDataStructure from "@duplojs/lang/dataStructure";
import type * as DCommon from "@duplojs/lang/common";
import type * as DEither from "@duplojs/lang/either";

// Une structure récursive se référence elle-même. Le type attendu est déclaré en amont
// pour permettre à TypeScript de typer cette dépendance récursive.
interface Tree {
	readonly value: string;
	readonly children: readonly Tree[];
}

const treeStructure: DDataStructure.Structure<Tree> = DDataStructure.object({
	value: DDataStructure.string(),
	children: DDataStructure.array(
		// Résolution différée : treeStructure n’est pas encore initialisée à sa construction.
		DDataStructure.lazy(() => treeStructure),
	),
}).contract();
type _CheckTreeStructure = DCommon.ExpectType<DDataStructure.StructureValue<typeof treeStructure>, Tree, "strict">;

// contract compare strictement l'inférence à Tree : une divergence produit une erreur de type.

const tree = {
	value: "root",
	children: [
		{
			value: "child",
			children: [],
		},
	],
};

const result = treeStructure.check(tree);
type _CheckTreeResult = DCommon.ExpectType<
	typeof result,
	DEither.Left<"async-error", DDataStructure.ErrorPromise>
		| DEither.Left<"check-error", DDataStructure.Error>
		| DEither.Right<"check-success", Tree>,
	"strict"
>;
