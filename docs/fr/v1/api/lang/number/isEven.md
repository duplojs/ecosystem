---
title: "DNumber.isEven | référence API Number"
description: "DNumber.isEven vérifie qu’un nombre est de reste nul dans la division par deux."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isInteger"
  link: "/fr/v1/api/lang/number/isInteger"
next:
  text: "isOdd"
  link: "/fr/v1/api/lang/number/isOdd"
---

# isEven

`DNumber.isEven` vérifie qu’un nombre est de reste nul dans la division par deux.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/number/isEven.ts-->
```

## Syntaxe

```ts
export function isEven<
	GenericNumber extends number,
>(
	number: GenericNumber,
): number is GenericNumber & Even;
```

## Paramètres

- `number` : nombre à vérifier.

## Valeur de retour

Retourne `true` si `number % 2 === 0` et `false` sinon. Dans la branche vraie, le type de la valeur reçoit la contrainte `Even`. Cette contrainte conserve la propriété dans le type sans modifier la valeur.

Pour les entiers, ce test reconnaît les nombres pairs, dont zéro et les entiers négatifs pairs. La contrainte `Even` ne confère pas séparément la contrainte `Integer`.

## Voir aussi

- [DNumber.isOdd](/fr/v1/api/lang/number/isOdd) : vérifier une propriété liée.
