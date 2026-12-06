---
title: "DNumber.isPositive | référence API Number"
description: "DNumber.isPositive vérifie qu’un nombre est positif ou nul."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "betweenThanOrEqual"
  link: "/fr/v1/api/lang/number/betweenThanOrEqual"
next:
  text: "isStrictPositive"
  link: "/fr/v1/api/lang/number/isStrictPositive"
---

# isPositive

`DNumber.isPositive` vérifie qu’un nombre est positif ou nul.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/number/isPositive/index.ts-->
```

## Syntaxe

```ts
export function isPositive<
	GenericNumber extends number,
>(
	number: GenericNumber,
): number is GenericNumber & Positive;
```

## Paramètres

- `number` : nombre à vérifier.

## Valeur de retour

Retourne `true` si `number >= 0` et `false` sinon. Dans la branche vraie, le type de la valeur reçoit la contrainte `Positive`. Cette contrainte conserve la propriété dans le type sans modifier la valeur.

Zéro est accepté. `Positive` représente la borne `GreaterThanOrEqual<0>` et peut être exploitée par les comparaisons de bornes.

## Exemples complémentaires

### Discriminer une valeur déjà contrainte

La comparaison reconnaît `Positive` comme une borne inclusive à zéro. La branche vraie conserve le solde positif ou nul et écarte la valeur strictement inférieure à -10.

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/isPositive/constraints.ts-->
```

## Voir aussi

- [DNumber.isStrictPositive](/fr/v1/api/lang/number/isStrictPositive) : vérifier une propriété liée.
