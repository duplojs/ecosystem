---
title: "DDataStructure.strictNegative - Référence API DataStructure"
description: "DDataStructure.strictNegative construit une contrainte pour un nombre strictement négatif."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "negative"
  link: "/fr/v1/api/lang/dataStructure/negative"
next:
  text: "notZero"
  link: "/fr/v1/api/lang/dataStructure/notZero"
---

# strictNegative

`DDataStructure.strictNegative` construit une contrainte qui exige un nombre strictement négatif. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/strictNegative.ts-->
```

## Syntaxe

```ts
export function strictNegative(): StrictNegativeConstraint;
```

## Valeur de retour

Retourne une `StrictNegativeConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.negative](/fr/v1/api/lang/dataStructure/negative) : accepter zéro.
