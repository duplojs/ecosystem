---
title: "DDataStructure.isNullable | référence API DataStructure"
description: "DDataStructure.isNullable : Détecte une structure `null` ou une union contenant une telle structure."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isOptional"
  link: "/fr/v1/api/lang/dataStructure/isOptional"
next:
  text: "isUndefinedStructure"
  link: "/fr/v1/api/lang/dataStructure/isUndefinedStructure"
---

# isNullable

`DDataStructure.isNullable` détecte une structure `null` ou une union contenant une telle structure.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/isNullable.ts-->
```

## Syntaxe

```ts
export function isNullable(structure: Structure): boolean;
```

## Paramètres

- `structure` : structure à identifier.

## Valeur de retour

Retourne `true` si la structure correspond à la forme recherchée, sinon `false`. Le résultat est un booléen et ne réduit pas le type TypeScript de `structure`.

## Points d’attention

Une structure différée est résolue et les unions sont parcourues après leur aplatissement. Cette identification inspecte la forme de la structure. Elle ne vérifie pas une donnée et ne tient pas compte des contraintes qui pourraient refuser `null`.

## Voir aussi

- [DDataStructure.isNullStructure](/fr/v1/api/lang/dataStructure/isNullStructure) : comparer les deux formes d’identification.
