---
title: "DString.isNumber | référence API String"
description: "DString.isNumber vérifie qu’une chaîne représente un nombre dans le format reconnu."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isKeyof"
  link: "/fr/v1/api/lang/string/isKeyof"
next:
  text: "isEmail"
  link: "/fr/v1/api/lang/string/isEmail"
---

# isNumber

`DString.isNumber` vérifie qu’une chaîne représente un nombre dans le format reconnu.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/isNumber.ts-->
```

## Syntaxe

```ts
export function isNumber<
	GenericValue extends string,
>(string: GenericValue): string is ComputeResult<GenericValue>;
```

Le format accepte un signe `-`, une partie décimale et un exposant `e` facultatif. Il refuse notamment les espaces, le signe `+` initial, `Infinity` et les notations hexadécimales.

## Paramètres

- `string` : chaîne à vérifier.

## Valeur de retour

Retourne `true` si la chaîne correspond au format décimal reconnu. Dans la branche vraie, elle reçoit la contrainte `Number` si elle n’est pas déjà connue comme numérique. La fonction ne convertit pas la chaîne en nombre.

## Voir aussi

- [DString.isComposedOf](/fr/v1/api/lang/string/isComposedOf) : vérifier des plages de caractères.
