---
title: "DDataStructure.safe | référence API DataStructure"
description: "DDataStructure.safe construit une contrainte pour un nombre fini strictement compris entre les bornes de précision sûre."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "integer"
  link: "/fr/v1/api/lang/dataStructure/integer"
next:
  text: "even"
  link: "/fr/v1/api/lang/dataStructure/even"
---

# safe

`DDataStructure.safe` construit une contrainte qui exige un nombre fini strictement compris entre les bornes de précision sûre. Associez-la à une structure numérique pour appliquer cette vérification aux valeurs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/safe.ts-->
```

## Syntaxe

```ts
export function safe(): SafeConstraint;
```

## Valeur de retour

Retourne une `SafeConstraint` compatible avec les structures numériques. Lorsqu'elle est associée à une structure, `StructureValue` inclut la garantie correspondante dans le type des valeurs validées.

## Points d’attention

Les bornes `Number.MIN_SAFE_INTEGER` et `Number.MAX_SAFE_INTEGER` sont exclues. Les fractions dans cet intervalle sont acceptées. Cette contrainte ne garantit pas que les opérations sur les fractions sont exactes. Associez-la à `integer()` si vous souhaitez aussi exiger un entier.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : construire une structure numérique.
- [DDataStructure.integer](/fr/v1/api/lang/dataStructure/integer) : exiger un entier.
