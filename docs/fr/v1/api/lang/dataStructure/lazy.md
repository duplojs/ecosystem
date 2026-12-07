---
title: "DDataStructure.lazy | référence API DataStructure"
description: "DDataStructure.lazy : diffère la résolution d’une structure à l’aide d’une fonction."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "nullable"
  link: "/fr/v1/api/lang/dataStructure/nullable"
next:
  text: "unwrapLazy"
  link: "/fr/v1/api/lang/dataStructure/unwrapLazy"
---

# lazy

`DDataStructure.lazy` diffère la résolution d’une structure à l’aide d’une fonction. Cela permet notamment de décrire une donnée récursive, comme un arbre dont les enfants sont eux-mêmes des arbres.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/lazy.ts-->
```

## Syntaxe

```ts
export function lazy<
	GenericStructure extends Structure,
	const GenericConstraints extends readonly Constraint<
		StructureValue<GenericStructure>
	>[] = readonly [],
>(
	getStructure: () => GenericStructure,
	constraints?: GenericConstraints,
): NoInfer<LazyStructure<
	StructureValue<GenericStructure>,
	readonly [...GenericConstraints]
>>;
```

## Paramètres

- `getStructure` : fonction sans argument qui retourne la structure à résoudre.
- `constraints` : contraintes supplémentaires sur la valeur décrite. Aucune par défaut.

## Valeur de retour

Retourne une `LazyStructure`. Son type de valeur correspond à celui de la structure résolue, éventuellement affiné par les contraintes.

## Points d’attention

Une référence directe à `tree` pendant sa propre initialisation accéderait à la variable trop tôt. La fonction passée à `lazy` reporte cet accès jusqu’au moment où la structure est nécessaire. Le résultat est mémorisé après sa première résolution.

Dans cet exemple, l’interface `Tree` fournit à TypeScript le type récursif qu’il ne peut pas inférer seul. `contract()` vérifie statiquement que la structure construite correspond exactement à ce type. La validation reste effectuée au runtime par `is` ou `check`.

## Voir aussi

- [DDataStructure.unwrapLazy](/fr/v1/api/lang/dataStructure/unwrapLazy) : Récupérer la structure résolue.
- [DDataStructure.array](/fr/v1/api/lang/dataStructure/array) : Décrire les enfants de l’arbre.
