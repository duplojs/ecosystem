---
title: "DDataStructure.maxElements - Référence API DataStructure"
description: "DDataStructure.maxElements construit une contrainte qui exige au plus le nombre d’éléments indiqué."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "minElements"
  link: "/fr/v1/api/lang/dataStructure/minElements"
next:
  text: "arrayLengthEqual"
  link: "/fr/v1/api/lang/dataStructure/arrayLengthEqual"
---

# maxElements

`DDataStructure.maxElements` construit une contrainte qui exige au plus le nombre d’éléments indiqué. Associez-la à une structure de tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/maxElements.ts-->
```

## Syntaxe

```ts
export function maxElements<
	GenericMax extends number,
>(
	max: GenericMax,
): MaxElementsConstraint<GenericMax>;
```

## Paramètres

- `max` : nombre d’éléments maximal.

## Valeur de retour

Retourne une `MaxElementsConstraint` compatible avec les structures de tableau. `StructureValue` inclut la garantie de cardinalité correspondante.

## Voir aussi

- [DDataStructure.array](/fr/v1/api/lang/dataStructure/array) : construire une structure de tableau.
