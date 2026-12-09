---
title: "DDataStructure.positive - Référence API DataStructure"
description: "DDataStructure.positive construit une contrainte pour un nombre positif ou nul."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "betweenThanOrEqual"
  link: "/fr/v1/api/lang/dataStructure/betweenThanOrEqual"
next:
  text: "strictPositive"
  link: "/fr/v1/api/lang/dataStructure/strictPositive"
---

# positive

`DDataStructure.positive` construit une contrainte qui exige un nombre positif ou nul. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/positive.ts-->
```

## Syntaxe

```ts
export function positive(): PositiveConstraint;
```

## Valeur de retour

Retourne une `PositiveConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.strictPositive](/fr/v1/api/lang/dataStructure/strictPositive) : exclure zéro.
