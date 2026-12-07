---
title: "DDataStructure.isUndefinedStructure | référence API DataStructure"
description: "DDataStructure.isUndefinedStructure : Détecte une structure de type dont le type est `undefined`."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isNullable"
  link: "/fr/v1/api/lang/dataStructure/isNullable"
next:
  text: "isNullStructure"
  link: "/fr/v1/api/lang/dataStructure/isNullStructure"
---

# isUndefinedStructure

`DDataStructure.isUndefinedStructure` détecte une structure de type dont le type est `undefined`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/isUndefinedStructure.ts-->
```

## Syntaxe

```ts
export function isUndefinedStructure(structure: Structure): boolean;
```

## Paramètres

- `structure` : structure à identifier.

## Valeur de retour

Retourne `true` si la structure correspond à la forme recherchée, sinon `false`. Le résultat est un booléen et ne réduit pas le type TypeScript de `structure`.

## Points d’attention

Une union optionnelle ou une structure différée autour de `undefined` ne correspond pas directement à cette forme. Pour détecter également les unions et résoudre les structures différées, utiliser `isOptional`.

## Voir aussi

- [DDataStructure.isOptional](/fr/v1/api/lang/dataStructure/isOptional) : comparer les deux formes d’identification.
