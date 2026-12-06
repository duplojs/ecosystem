---
title: "DNumber.isNotZero | référence API Number"
description: "DNumber.isNotZero vérifie qu’un nombre est différent de zéro."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isStrictNegative"
  link: "/fr/v1/api/lang/number/isStrictNegative"
next:
  text: "isInteger"
  link: "/fr/v1/api/lang/number/isInteger"
---

# isNotZero

`DNumber.isNotZero` vérifie qu’un nombre est différent de zéro.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/number/isNotZero.ts-->
```

## Syntaxe

```ts
export function isNotZero<
	GenericNumber extends number,
>(
	number: GenericNumber,
): number is GenericNumber & NotZero;
```

## Paramètres

- `number` : nombre à vérifier.

## Valeur de retour

Retourne `true` si `number !== 0` et `false` sinon. Dans la branche vraie, le type de la valeur reçoit la contrainte `NotZero`. Cette contrainte conserve la propriété dans le type sans modifier la valeur.

Les deux zéros JavaScript, `0` et `-0`, sont refusés. Cette vérification accepte notamment `NaN` et les infinis.

## Voir aussi

- [DNumber.isStrictPositive](/fr/v1/api/lang/number/isStrictPositive) : vérifier une propriété liée.
