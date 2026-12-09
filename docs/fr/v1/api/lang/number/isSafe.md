---
title: "DNumber.isSafe - Référence API Number"
description: "DNumber.isSafe vérifie qu’un nombre est fini et compris strictement entre les bornes de précision sûre."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isMultipleOf"
  link: "/fr/v1/api/lang/number/isMultipleOf"
next:
  text: "sum"
  link: "/fr/v1/api/lang/number/sum"
---

# isSafe

`DNumber.isSafe` vérifie qu’un nombre est fini et compris strictement entre les bornes de précision sûre.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/number/isSafe.ts-->
```

## Syntaxe

```ts
export function isSafe<
	GenericNumber extends number,
>(
	number: GenericNumber,
): number is GenericNumber & Safe;
```

## Paramètres

- `number` : nombre à vérifier.

## Valeur de retour

Retourne `true` si `number > Number.MIN_SAFE_INTEGER && number < Number.MAX_SAFE_INTEGER` et `false` sinon. Dans la branche vraie, le type de la valeur reçoit la contrainte `Safe`. Cette contrainte conserve la propriété dans le type sans modifier la valeur.

Les bornes `Number.MIN_SAFE_INTEGER` et `Number.MAX_SAFE_INTEGER` sont exclues. Les fractions dans cet intervalle sont acceptées. Ce test ne garantit ni que le nombre est entier ni que les opérations sur les fractions sont exactes.

## Voir aussi

- [DNumber.isInteger](/fr/v1/api/lang/number/isInteger) : vérifier une propriété liée.
