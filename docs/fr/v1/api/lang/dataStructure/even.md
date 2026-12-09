---
title: "DDataStructure.even - Référence API DataStructure"
description: "DDataStructure.even construit une contrainte pour un nombre dont le reste de la division par deux est nul."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "safe"
  link: "/fr/v1/api/lang/dataStructure/safe"
next:
  text: "odd"
  link: "/fr/v1/api/lang/dataStructure/odd"
---

# even

`DDataStructure.even` construit une contrainte qui exige un nombre dont le reste de la division par deux est nul. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/even.ts-->
```

## Syntaxe

```ts
export function even(): EvenConstraint;
```

## Valeur de retour

Retourne une `EvenConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Points d’attention

Le test utilise `value % 2 === 0`. Il accepte les entiers pairs négatifs et zéro. Il ne vérifie pas séparément que la valeur est entière.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.odd](/fr/v1/api/lang/dataStructure/odd) : vérifier un reste non nul par deux.
