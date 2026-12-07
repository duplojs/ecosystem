---
title: "DDataStructure.regex | référence API DataStructure"
description: "DDataStructure.regex construit une contrainte pour une correspondance avec une expression régulière."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "include"
  link: "/fr/v1/api/lang/dataStructure/include"
next:
  text: "numberInString"
  link: "/fr/v1/api/lang/dataStructure/numberInString"
---

# regex

`DDataStructure.regex` construit une contrainte qui exige une correspondance avec une expression régulière. Associez-la à une structure de chaîne pour vérifier ses valeurs.

La vérification utilise `RegExp.test`. Sans ancres, une correspondance partielle suffit. Les expressions avec le drapeau `g` ou `y` conservent leur état `lastIndex` entre les vérifications.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/regex.ts-->
```

## Syntaxe

```ts
export function regex(
	regex: RegExp,
): RegexConstraint;
```

## Paramètres

- `regex` : expression régulière utilisée pour la vérification.

## Valeur de retour

Retourne une `RegexConstraint` compatible avec les structures de chaîne. La contrainte vérifie la correspondance au runtime sans enrichir le type de la valeur, qui reste `string`.

## Voir aussi

- [DDataStructure.string](/fr/v1/api/lang/dataStructure/string) : construire une structure de chaîne.
- [DDataStructure.startsWith](/fr/v1/api/lang/dataStructure/startsWith) : appliquer une autre contrainte aux chaînes.
