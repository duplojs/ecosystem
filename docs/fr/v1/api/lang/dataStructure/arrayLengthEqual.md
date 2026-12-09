---
title: "DDataStructure.arrayLengthEqual - Référence API DataStructure"
description: "DDataStructure.arrayLengthEqual construit une contrainte qui exige exactement le nombre d’éléments indiqué."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "maxElements"
  link: "/fr/v1/api/lang/dataStructure/maxElements"
next:
  text: "refine"
  link: "/fr/v1/api/lang/dataStructure/refine"
---

# arrayLengthEqual

`DDataStructure.arrayLengthEqual` construit une contrainte qui exige exactement le nombre d’éléments indiqué. Associez-la à une structure de tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/arrayLengthEqual.ts-->
```

## Syntaxe

```ts
export function arrayLengthEqual<
	GenericLength extends number,
>(
	length: GenericLength,
): ArrayLengthEqualConstraint<GenericLength>;
```

## Paramètres

- `length` : nombre d’éléments attendu.

## Valeur de retour

Retourne une `ArrayLengthEqualConstraint` compatible avec les structures de tableau. `StructureValue` inclut la garantie de cardinalité correspondante.

## Voir aussi

- [DDataStructure.array](/fr/v1/api/lang/dataStructure/array) : construire une structure de tableau.
