---
title: "DDataStructure.negative | référence API DataStructure"
description: "DDataStructure.negative construit une contrainte pour un nombre négatif ou nul."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "strictPositive"
  link: "/fr/v1/api/lang/dataStructure/strictPositive"
next:
  text: "strictNegative"
  link: "/fr/v1/api/lang/dataStructure/strictNegative"
---

# negative

`DDataStructure.negative` construit une contrainte qui exige un nombre négatif ou nul. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/negative.ts-->
```

## Syntaxe

```ts
export function negative(): NegativeConstraint;
```

## Valeur de retour

Retourne une `NegativeConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.strictNegative](/fr/v1/api/lang/dataStructure/strictNegative) : exclure zéro.
