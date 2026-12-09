---
title: "DNumber.greaterThanOrEqual - Référence API Number"
description: "DNumber.greaterThanOrEqual vérifie qu’un nombre est supérieur ou égal à une borne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "greaterThan"
  link: "/fr/v1/api/lang/number/greaterThan"
next:
  text: "lessThan"
  link: "/fr/v1/api/lang/number/lessThan"
---

# greaterThanOrEqual

`DNumber.greaterThanOrEqual` vérifie qu’un nombre est supérieur ou égal à une borne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/greaterThanOrEqual/index.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function greaterThanOrEqual<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	threshold: GenericThreshold & RequireApplyGreaterThanOrEqual<GenericThreshold>,
): (
	value: GenericValue,
) => value is GreaterThanOrEqualOutput<GenericValue, GenericThreshold>;
```

### Signature curifiée avec prédicat booléen

```ts
export function greaterThanOrEqual<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	threshold: GenericThreshold & RequireApplyGreaterThanOrEqualBoolean<GenericThreshold>,
): (
	value: GenericValue,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function greaterThanOrEqual<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	value: GenericValue,
	threshold: GenericThreshold & RequireApplyGreaterThanOrEqual<GenericThreshold>,
): value is GreaterThanOrEqualOutput<GenericValue, GenericThreshold>;
```

### Signature directe avec prédicat booléen

```ts
export function greaterThanOrEqual<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	value: GenericValue,
	threshold: GenericThreshold & RequireApplyGreaterThanOrEqualBoolean<GenericThreshold>,
): boolean;
```

Les types auxiliaires représentent les calculs internes de compatibilité. Pour obtenir un prédicat de type, chaque borne doit être un littéral numérique simple, non contraint. Une borne de type `number` utilise la surcharge booléenne et ne produit pas cet affinement.

## Paramètres

- `value` : nombre à vérifier.
- `threshold` : borne de comparaison.

## Valeur de retour

Retourne `true` lorsque `value >= threshold` et `false` sinon. Avec une borne littérale, la branche vraie reçoit la contrainte `GreaterThanOrEqual` si nécessaire. Une garantie déjà suffisante est conservée et les membres d’une union dont les bornes sont incompatibles peuvent être écartés. Ces contraintes existent uniquement dans les types et ne modifient pas la valeur.

Une borne existante stricte ou inclusive au moins aussi élevée suffit déjà. Par exemple, `GreaterThan<10>` suffit pour vérifier `greaterThanOrEqual(value, 10)`. Une vérification plus exigeante peut ajouter une intersection sans supprimer la contrainte précédente.

## Exemples complémentaires

### Discriminer une union de valeurs contraintes

La branche vraie écarte les températures strictement négatives et conserve celles qui dépassent déjà 10. Les températures entre -5 et 15 reçoivent la garantie `GreaterThanOrEqual<10>`. La seconde vérification écarte les températures strictement supérieures à 10. Dans la branche `else`, la plage de -5 à 15 reste possible.

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/greaterThanOrEqual/constraints.ts-->
```

## Voir aussi

- [DNumber.greaterThan](/fr/v1/api/lang/number/greaterThan) : comparer avec une borne stricte.
- [DNumber.lessThanOrEqual](/fr/v1/api/lang/number/lessThanOrEqual) : établir une borne supérieure inclusive.
