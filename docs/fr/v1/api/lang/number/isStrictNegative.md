---
title: "DNumber.isStrictNegative - Référence API Number"
description: "DNumber.isStrictNegative vérifie qu’un nombre est strictement négatif."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isNegative"
  link: "/fr/v1/api/lang/number/isNegative"
next:
  text: "isNotZero"
  link: "/fr/v1/api/lang/number/isNotZero"
---

# isStrictNegative

`DNumber.isStrictNegative` vérifie qu’un nombre est strictement négatif.

## Exemple

```ts twoslash
// @errors: 2345
<!--@include: @/examples/v1/api/lang/number/isStrictNegative/index.ts-->
```

## Syntaxe

```ts
export function isStrictNegative<
	GenericNumber extends number,
>(
	number: GenericNumber,
): number is GenericNumber & Negative;
```

## Paramètres

- `number` : nombre à vérifier.

## Valeur de retour

Retourne `true` si `number < 0` et `false` sinon. Dans la branche vraie, le type de la valeur reçoit la contrainte `Negative`. Cette contrainte conserve la propriété dans le type sans modifier la valeur.

Zéro est exclu à l’exécution. La signature établit toutefois `Negative`, équivalente à `LessThanOrEqual<0>`, et non `StrictNegative`. Le type obtenu ne conserve donc pas la stricte exclusion de zéro.

## Exemples complémentaires

### Discriminer une valeur strictement négative

Une valeur portant déjà `StrictNegative` est reconnue par `lessThan` comme strictement inférieure à zéro. La branche vraie écarte la valeur positive ou nulle. Cette contrainte préexistante est plus précise que `Negative`, celle produite par `isStrictNegative`.

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/isStrictNegative/constraints.ts-->
```

## Voir aussi

- [DNumber.lessThan](/fr/v1/api/lang/number/lessThan) : vérifier une propriété liée.
