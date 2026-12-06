---
title: "DNumber.isOdd | référence API Number"
description: "DNumber.isOdd vérifie qu’un nombre est de reste non nul dans la division par deux."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isEven"
  link: "/fr/v1/api/lang/number/isEven"
next:
  text: "isMultipleOf"
  link: "/fr/v1/api/lang/number/isMultipleOf"
---

# isOdd

`DNumber.isOdd` vérifie qu’un nombre est de reste non nul dans la division par deux.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/number/isOdd.ts-->
```

## Syntaxe

```ts
export function isOdd<
	GenericNumber extends number,
>(
	number: GenericNumber,
): number is GenericNumber & Odd;
```

## Paramètres

- `number` : nombre à vérifier.

## Valeur de retour

Retourne `true` si `number % 2 !== 0` et `false` sinon. Dans la branche vraie, le type de la valeur reçoit la contrainte `Odd`. Cette contrainte conserve la propriété dans le type sans modifier la valeur.

Pour les entiers, ce test reconnaît les nombres impairs, y compris les négatifs. Il accepte aussi les fractions, `NaN` et les infinis, dont le reste n’est pas égal à zéro. Vérifiez séparément `isInteger` si un entier impair est nécessaire.

## Voir aussi

- [DNumber.isInteger](/fr/v1/api/lang/number/isInteger) : vérifier une propriété liée.
