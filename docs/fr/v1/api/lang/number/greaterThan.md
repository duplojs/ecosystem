---
title: "DNumber.greaterThan - Référence API Number"
description: "DNumber.greaterThan vérifie qu’un nombre est strictement supérieur à une borne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Number"
  link: "/fr/v1/api/lang/number/"
next:
  text: "greaterThanOrEqual"
  link: "/fr/v1/api/lang/number/greaterThanOrEqual"
---

# greaterThan

`DNumber.greaterThan` vérifie qu’un nombre est strictement supérieur à une borne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/greaterThan/index.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function greaterThan<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	threshold: GenericThreshold & RequireApplyGreaterThan<GenericThreshold>,
): (
	value: GenericValue,
) => value is GreaterThanOutput<GenericValue, GenericThreshold>;
```

### Signature curifiée avec prédicat booléen

```ts
export function greaterThan<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	threshold: GenericThreshold & RequireApplyGreaterThanBoolean<GenericThreshold>,
): (
	value: GenericValue,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function greaterThan<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	value: GenericValue,
	threshold: GenericThreshold & RequireApplyGreaterThan<GenericThreshold>,
): value is GreaterThanOutput<GenericValue, GenericThreshold>;
```

### Signature directe avec prédicat booléen

```ts
export function greaterThan<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	value: GenericValue,
	threshold: GenericThreshold & RequireApplyGreaterThanBoolean<GenericThreshold>,
): boolean;
```

Les types auxiliaires représentent les calculs internes de compatibilité. Pour obtenir un prédicat de type, chaque borne doit être un littéral numérique simple, non contraint. Une borne de type `number` utilise la surcharge booléenne et ne produit pas cet affinement.

## Paramètres

- `value` : nombre à vérifier.
- `threshold` : borne de comparaison.

## Valeur de retour

Retourne `true` lorsque `value > threshold` et `false` sinon. Avec une borne littérale, la branche vraie reçoit la contrainte `GreaterThan` si nécessaire. Une garantie déjà suffisante est conservée et les membres d’une union dont les bornes sont incompatibles peuvent être écartés. Ces contraintes existent uniquement dans les types et ne modifient pas la valeur.

Une borne stricte existante au moins aussi élevée, ou une borne inclusive strictement plus élevée, suffit déjà. Par exemple, `GreaterThanOrEqual<20>` suffit pour vérifier `greaterThan(value, 10)`. Une vérification plus exigeante peut ajouter une intersection sans supprimer la contrainte précédente.

## Exemples complémentaires

### Discriminer une union de valeurs contraintes

La première branche écarte les valeurs au plus égales à 10. Celles qui sont déjà supérieures ou égales à 20 gardent leur garantie, tandis que les valeurs entre 5 et 30 reçoivent une borne stricte supplémentaire. La seconde vérification écarte les valeurs supérieures ou égales à 20. La branche `else` conserve les possibilités qui peuvent être inférieures ou égales à 10.

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/greaterThan/discriminate.ts-->
```

## Voir aussi

- [DNumber.greaterThanOrEqual](/fr/v1/api/lang/number/greaterThanOrEqual) : comparer avec une borne inclusive.
- [DNumber.lessThan](/fr/v1/api/lang/number/lessThan) : établir une borne supérieure stricte.
