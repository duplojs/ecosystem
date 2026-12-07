---
title: "DDataStructure.isNullStructure | référence API DataStructure"
description: "DDataStructure.isNullStructure : Détecte une structure de type dont le type est `null`."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isUndefinedStructure"
  link: "/fr/v1/api/lang/dataStructure/isUndefinedStructure"
next:
  text: "fundamentalTypeIdentifier"
  link: "/fr/v1/api/lang/dataStructure/fundamentalTypeIdentifier"
---

# isNullStructure

`DDataStructure.isNullStructure` détecte une structure de type dont le type est `null`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/isNullStructure.ts-->
```

## Syntaxe

```ts
export function isNullStructure(structure: Structure): boolean;
```

## Paramètres

- `structure` : structure à identifier.

## Valeur de retour

Retourne `true` si la structure correspond à la forme recherchée, sinon `false`. Le résultat est un booléen et ne réduit pas le type TypeScript de `structure`.

## Points d’attention

Une union nullable ou une structure différée autour de `null` ne correspond pas directement à cette forme. Pour détecter également les unions et résoudre les structures différées, utiliser `isNullable`.

## Voir aussi

- [DDataStructure.isNullable](/fr/v1/api/lang/dataStructure/isNullable) : comparer les deux formes d’identification.
