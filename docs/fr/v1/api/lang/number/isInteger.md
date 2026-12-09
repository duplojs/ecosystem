---
title: "DNumber.isInteger - Référence API Number"
description: "DNumber.isInteger vérifie qu’un nombre est entier."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isNotZero"
  link: "/fr/v1/api/lang/number/isNotZero"
next:
  text: "isEven"
  link: "/fr/v1/api/lang/number/isEven"
---

# isInteger

`DNumber.isInteger` vérifie qu’un nombre est entier.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/number/isInteger.ts-->
```

## Syntaxe

```ts
export function isInteger<
	GenericNumber extends number,
>(
	number: GenericNumber,
): number is GenericNumber & Integer;
```

## Paramètres

- `number` : nombre à vérifier.

## Valeur de retour

Retourne `true` si `Number.isInteger(number)` et `false` sinon. Dans la branche vraie, le type de la valeur reçoit la contrainte `Integer`. Cette contrainte conserve la propriété dans le type sans modifier la valeur.

Cette vérification refuse les fractions, `NaN` et les infinis. Elle ne garantit pas que l’entier est sûr.

## Voir aussi

- [DNumber.isSafe](/fr/v1/api/lang/number/isSafe) : vérifier une propriété liée.
