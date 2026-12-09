---
title: "DDataStructure.numberInString - Référence API DataStructure"
description: "DDataStructure.numberInString construit une contrainte pour une représentation décimale de nombre."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "regex"
  link: "/fr/v1/api/lang/dataStructure/regex"
next:
  text: "email"
  link: "/fr/v1/api/lang/dataStructure/email"
---

# numberInString

`DDataStructure.numberInString` construit une contrainte qui exige une représentation décimale de nombre. Associez-la à une structure de chaîne pour vérifier ses valeurs.

Le format accepte un signe `-` initial, des chiffres avec une partie décimale facultative ou un point suivi de chiffres, puis un exposant `e` facultatif avec son signe. Il refuse les espaces, le signe `+` initial, `Infinity` et les notations hexadécimales. La chaîne n’est pas convertie en nombre.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/numberInString.ts-->
```

## Syntaxe

```ts
export function numberInString(): NumberInStringConstraint;
```

## Valeur de retour

Retourne une `NumberInStringConstraint` compatible avec les structures de chaîne. Le type `StructureValue` inclut la garantie correspondante pour les valeurs validées.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.regex](/fr/v1/api/lang/dataStructure/regex) : appliquer une autre contrainte aux chaînes.
