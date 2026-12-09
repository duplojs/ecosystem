---
title: "DNumber.isNegative - Référence API Number"
description: "DNumber.isNegative vérifie qu’un nombre est négatif ou nul."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isStrictPositive"
  link: "/fr/v1/api/lang/number/isStrictPositive"
next:
  text: "isStrictNegative"
  link: "/fr/v1/api/lang/number/isStrictNegative"
---

# isNegative

`DNumber.isNegative` vérifie qu’un nombre est négatif ou nul.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/number/isNegative/index.ts-->
```

## Syntaxe

```ts
export function isNegative<
	GenericNumber extends number,
>(
	number: GenericNumber,
): number is GenericNumber & Negative;
```

## Paramètres

- `number` : nombre à vérifier.

## Valeur de retour

Retourne `true` si `number <= 0` et `false` sinon. Dans la branche vraie, le type de la valeur reçoit la contrainte `Negative`. Cette contrainte conserve la propriété dans le type sans modifier la valeur.

Zéro est accepté. `Negative` représente la borne `LessThanOrEqual<0>` et peut être exploitée par les comparaisons de bornes.

## Exemples complémentaires

### Discriminer une valeur déjà contrainte

La comparaison reconnaît `Negative` comme une borne inclusive à zéro. La branche vraie conserve la valeur négative ou nulle et écarte celle strictement supérieure à 10.

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/isNegative/constraints.ts-->
```

## Voir aussi

- [DNumber.isStrictNegative](/fr/v1/api/lang/number/isStrictNegative) : vérifier une propriété liée.
