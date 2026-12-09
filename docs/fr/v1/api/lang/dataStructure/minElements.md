---
title: "DDataStructure.minElements - Référence API DataStructure"
description: "DDataStructure.minElements construit une contrainte qui exige au moins le nombre d’éléments indiqué."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "segmentPath"
  link: "/fr/v1/api/lang/dataStructure/segmentPath"
next:
  text: "maxElements"
  link: "/fr/v1/api/lang/dataStructure/maxElements"
---

# minElements

`DDataStructure.minElements` construit une contrainte qui exige au moins le nombre d’éléments indiqué. Associez-la à une structure de tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/minElements.ts-->
```

## Syntaxe

```ts
export function minElements<
	GenericMin extends number,
>(
	min: GenericMin,
): MinElementsConstraint<GenericMin>;
```

## Paramètres

- `min` : nombre d’éléments minimal.

## Valeur de retour

Retourne une `MinElementsConstraint` compatible avec les structures de tableau. `StructureValue` inclut la garantie de cardinalité correspondante.

## Voir aussi

- [DDataStructure.array](/fr/v1/api/lang/dataStructure/array) : construire une structure de tableau.
