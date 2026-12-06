---
title: "DNumber.lessThan | référence API Number"
description: "DNumber.lessThan vérifie qu’un nombre est strictement inférieur à une borne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "greaterThanOrEqual"
  link: "/fr/v1/api/lang/number/greaterThanOrEqual"
next:
  text: "lessThanOrEqual"
  link: "/fr/v1/api/lang/number/lessThanOrEqual"
---

# lessThan

`DNumber.lessThan` vérifie qu’un nombre est strictement inférieur à une borne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/lessThan/index.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function lessThan<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	threshold: GenericThreshold & RequireApplyLessThan<GenericThreshold>,
): (
	value: GenericValue,
) => value is LessThanOutput<GenericValue, GenericThreshold>;
```

### Signature curifiée avec prédicat booléen

```ts
export function lessThan<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	threshold: GenericThreshold & RequireApplyLessThanBoolean<GenericThreshold>,
): (
	value: GenericValue,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function lessThan<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	value: GenericValue,
	threshold: GenericThreshold & RequireApplyLessThan<GenericThreshold>,
): value is LessThanOutput<GenericValue, GenericThreshold>;
```

### Signature directe avec prédicat booléen

```ts
export function lessThan<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	value: GenericValue,
	threshold: GenericThreshold & RequireApplyLessThanBoolean<GenericThreshold>,
): boolean;
```

Les types auxiliaires représentent les calculs internes de compatibilité. Pour obtenir un prédicat de type, chaque borne doit être un littéral numérique simple, non contraint. Une borne de type `number` utilise la surcharge booléenne et ne produit pas cet affinement.

## Paramètres

- `value` : nombre à vérifier.
- `threshold` : borne de comparaison.

## Valeur de retour

Retourne `true` lorsque `value < threshold` et `false` sinon. Avec une borne littérale, la branche vraie reçoit la contrainte `LessThan` si nécessaire. Une garantie déjà suffisante est conservée et les membres d’une union dont les bornes sont incompatibles peuvent être écartés. Ces contraintes existent uniquement dans les types et ne modifient pas la valeur.

Une borne stricte existante au plus égale, ou une borne inclusive strictement plus basse, suffit déjà. Par exemple, `LessThanOrEqual<5>` suffit pour vérifier `lessThan(value, 10)`. Une vérification plus exigeante peut ajouter une intersection sans supprimer la contrainte précédente.

## Exemples complémentaires

### Discriminer une union de valeurs contraintes

La branche vraie écarte les soldes supérieurs ou égaux à 100 et conserve ceux qui ne dépassent pas 20. Les soldes entre 0 et 120 reçoivent la garantie `LessThan<100>`. La seconde vérification écarte les soldes au plus égaux à 20. La plage de 0 à 120 reste possible dans la branche `else`.

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/lessThan/constraints.ts-->
```

## Voir aussi

- [DNumber.lessThanOrEqual](/fr/v1/api/lang/number/lessThanOrEqual) : comparer avec une borne inclusive.
- [DNumber.greaterThan](/fr/v1/api/lang/number/greaterThan) : établir une borne inférieure stricte.
