---
title: "DNumber.isStrictPositive - Référence API Number"
description: "DNumber.isStrictPositive vérifie qu’un nombre est strictement positif."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isPositive"
  link: "/fr/v1/api/lang/number/isPositive"
next:
  text: "isNegative"
  link: "/fr/v1/api/lang/number/isNegative"
---

# isStrictPositive

`DNumber.isStrictPositive` vérifie qu’un nombre est strictement positif.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/number/isStrictPositive/index.ts-->
```

## Syntaxe

```ts
export function isStrictPositive<
	GenericNumber extends number,
>(
	number: GenericNumber,
): number is GenericNumber & StrictPositive;
```

## Paramètres

- `number` : nombre à vérifier.

## Valeur de retour

Retourne `true` si `number > 0` et `false` sinon. Dans la branche vraie, le type de la valeur reçoit la contrainte `StrictPositive`. Cette contrainte conserve la propriété dans le type sans modifier la valeur.

Zéro est exclu. `StrictPositive` représente la borne `GreaterThan<0>` et peut être exploitée par les comparaisons de bornes.

## Exemples complémentaires

### Discriminer une valeur déjà contrainte

La comparaison reconnaît `StrictPositive` comme une borne stricte à zéro. Dans la transformation de `when`, la valeur négative ou nulle est écartée. Si le test échoue, `when` conserve la valeur initiale.

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/isStrictPositive/constraints.ts-->
```

## Voir aussi

- [DNumber.isPositive](/fr/v1/api/lang/number/isPositive) : vérifier une propriété liée.
