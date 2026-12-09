---
title: "DNumber.lessThanOrEqual - Référence API Number"
description: "DNumber.lessThanOrEqual vérifie qu’un nombre est inférieur ou égal à une borne."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "lessThan"
  link: "/fr/v1/api/lang/number/lessThan"
next:
  text: "betweenThan"
  link: "/fr/v1/api/lang/number/betweenThan"
---

# lessThanOrEqual

`DNumber.lessThanOrEqual` vérifie qu’un nombre est inférieur ou égal à une borne.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/lessThanOrEqual/index.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function lessThanOrEqual<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	threshold: GenericThreshold & RequireApplyLessThanOrEqual<GenericThreshold>,
): (
	value: GenericValue,
) => value is LessThanOrEqualOutput<GenericValue, GenericThreshold>;
```

### Signature curifiée avec prédicat booléen

```ts
export function lessThanOrEqual<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	threshold: GenericThreshold & RequireApplyLessThanOrEqualBoolean<GenericThreshold>,
): (
	value: GenericValue,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function lessThanOrEqual<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	value: GenericValue,
	threshold: GenericThreshold & RequireApplyLessThanOrEqual<GenericThreshold>,
): value is LessThanOrEqualOutput<GenericValue, GenericThreshold>;
```

### Signature directe avec prédicat booléen

```ts
export function lessThanOrEqual<
	GenericValue extends number,
	const GenericThreshold extends number,
>(
	value: GenericValue,
	threshold: GenericThreshold & RequireApplyLessThanOrEqualBoolean<GenericThreshold>,
): boolean;
```

Les types auxiliaires représentent les calculs internes de compatibilité. Pour obtenir un prédicat de type, chaque borne doit être un littéral numérique simple, non contraint. Une borne de type `number` utilise la surcharge booléenne et ne produit pas cet affinement.

## Paramètres

- `value` : nombre à vérifier.
- `threshold` : borne de comparaison.

## Valeur de retour

Retourne `true` lorsque `value <= threshold` et `false` sinon. Avec une borne littérale, la branche vraie reçoit la contrainte `LessThanOrEqual` si nécessaire. Une garantie déjà suffisante est conservée et les membres d’une union dont les bornes sont incompatibles peuvent être écartés. Ces contraintes existent uniquement dans les types et ne modifient pas la valeur.

Une borne existante stricte ou inclusive au plus égale suffit déjà. Par exemple, `LessThan<10>` suffit pour vérifier `lessThanOrEqual(value, 10)`. Une vérification plus exigeante peut ajouter une intersection sans supprimer la contrainte précédente.

## Exemples complémentaires

### Discriminer une union de valeurs contraintes

La branche vraie écarte les durées strictement supérieures à 60 et conserve celles qui sont déjà inférieures à 30. Les durées entre 20 et 90 reçoivent `LessThanOrEqual<60>`. La seconde vérification écarte les durées strictement inférieures à 30. La plage de 20 à 90 reste possible dans la branche `else`.

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/lessThanOrEqual/constraints.ts-->
```

## Voir aussi

- [DNumber.lessThan](/fr/v1/api/lang/number/lessThan) : comparer avec une borne stricte.
- [DNumber.greaterThanOrEqual](/fr/v1/api/lang/number/greaterThanOrEqual) : établir une borne inférieure inclusive.
