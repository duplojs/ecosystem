---
title: "DDataStructure.array | référence API DataStructure"
description: "DDataStructure.array : décrit un tableau dont chaque élément respecte une même structure."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "object"
  link: "/fr/v1/api/lang/dataStructure/object"
next:
  text: "record"
  link: "/fr/v1/api/lang/dataStructure/record"
---

# array

`DDataStructure.array` décrit un tableau dont chaque élément respecte une même structure. Cette structure peut elle-même décrire un objet, une union ou une autre collection.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/array/index.ts-->
```

## Syntaxe

```ts
export function array<
	GenericStructure extends Structure,
	const GenericConstraints extends readonly Constraint<
		readonly StructureValue<GenericStructure>[]
	>[] = readonly [],
>(
	element: GenericStructure,
	constraints?: GenericConstraints,
): NoInfer<ArrayStructure<
	readonly StructureValue<GenericStructure>[],
	readonly [...GenericConstraints]
>>;
```

## Paramètres

- `element` : structure appliquée à chaque élément.
- `constraints` : contraintes sur le tableau entier, par exemple sa longueur. Aucune par défaut.

## Valeur de retour

Retourne une `ArrayStructure`. `StructureValue` extrait un tableau en lecture seule des valeurs décrites par `element`.

## Points d’attention

Un tableau vide est accepté si aucune contrainte ne l’interdit. `is` vérifie les éléments et `check` fournit un résultat avec la valeur ou une erreur. Pour une contrainte asynchrone, utilisez `asyncCheck`.

## Exemples complémentaires

### Imposer une taille minimale

La contrainte porte sur le tableau entier. Elle garantit au moins deux éléments lors de la validation et enrichit le type extrait.

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/array/length.ts-->
```

## Voir aussi

- [DDataStructure.object](/fr/v1/api/lang/dataStructure/object) : Décrire les propriétés des éléments.
- [DDataStructure.minElements](/fr/v1/api/lang/dataStructure/minElements) : Imposer un nombre minimal d’éléments.
