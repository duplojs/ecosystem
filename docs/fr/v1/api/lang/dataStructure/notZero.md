---
title: "DDataStructure.notZero - Référence API DataStructure"
description: "DDataStructure.notZero construit une contrainte pour un nombre différent de zéro."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "strictNegative"
  link: "/fr/v1/api/lang/dataStructure/strictNegative"
next:
  text: "integer"
  link: "/fr/v1/api/lang/dataStructure/integer"
---

# notZero

`DDataStructure.notZero` construit une contrainte qui exige un nombre différent de zéro. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/notZero.ts-->
```

## Syntaxe

```ts
export function notZero(): NotZeroConstraint;
```

## Valeur de retour

Retourne une `NotZeroConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.strictPositive](/fr/v1/api/lang/dataStructure/strictPositive) : exiger un nombre strictement positif.
