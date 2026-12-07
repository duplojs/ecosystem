---
title: "DDataStructure.strictPositive | référence API DataStructure"
description: "DDataStructure.strictPositive construit une contrainte pour un nombre strictement positif."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "positive"
  link: "/fr/v1/api/lang/dataStructure/positive"
next:
  text: "negative"
  link: "/fr/v1/api/lang/dataStructure/negative"
---

# strictPositive

`DDataStructure.strictPositive` construit une contrainte qui exige un nombre strictement positif. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/strictPositive.ts-->
```

## Syntaxe

```ts
export function strictPositive(): StrictPositiveConstraint;
```

## Valeur de retour

Retourne une `StrictPositiveConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.positive](/fr/v1/api/lang/dataStructure/positive) : accepter zéro.
