---
title: "DDataStructure.isOptional | référence API DataStructure"
description: "DDataStructure.isOptional : Détecte une structure `undefined` ou une union contenant une telle structure."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "createCodecs"
  link: "/fr/v1/api/lang/dataStructure/createCodecs"
next:
  text: "isNullable"
  link: "/fr/v1/api/lang/dataStructure/isNullable"
---

# isOptional

`DDataStructure.isOptional` détecte une structure `undefined` ou une union contenant une telle structure.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/isOptional.ts-->
```

## Syntaxe

```ts
export function isOptional(structure: Structure): boolean;
```

## Paramètres

- `structure` : structure à identifier.

## Valeur de retour

Retourne `true` si la structure correspond à la forme recherchée, sinon `false`. Le résultat est un booléen et ne réduit pas le type TypeScript de `structure`.

## Points d’attention

Une structure différée est résolue et les unions sont parcourues après leur aplatissement. Cette identification inspecte la forme de la structure. Elle ne vérifie pas une donnée et ne tient pas compte des contraintes qui pourraient refuser `undefined`.

## Voir aussi

- [DDataStructure.isUndefinedStructure](/fr/v1/api/lang/dataStructure/isUndefinedStructure) : comparer les deux formes d’identification.
