---
title: "DNumber.betweenThan - Référence API Number"
description: "DNumber.betweenThan vérifie qu’un nombre est strictement compris entre deux bornes."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "lessThanOrEqual"
  link: "/fr/v1/api/lang/number/lessThanOrEqual"
next:
  text: "betweenThanOrEqual"
  link: "/fr/v1/api/lang/number/betweenThanOrEqual"
---

# betweenThan

`DNumber.betweenThan` vérifie qu’un nombre est strictement compris entre deux bornes.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/betweenThan/index.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function betweenThan<
	GenericValue extends number,
	const GenericGreater extends number,
	const GenericLess extends number,
>(
	greater: GenericGreater & RequireApplyBetweenThan<GenericGreater>,
	less: GenericLess & RequireApplyBetweenThan<GenericLess>,
): (
	value: GenericValue,
) => value is BetweenThanOutput<GenericValue, GenericGreater, GenericLess>;
```

### Signature curifiée avec prédicat booléen

```ts
export function betweenThan<
	GenericValue extends number,
	const GenericGreater extends number,
	const GenericLess extends number,
>(
	greater: GenericGreater & RequireApplyBetweenThanBoolean<GenericGreater>,
	less: GenericLess & RequireApplyBetweenThanBoolean<GenericLess>,
): (
	value: GenericValue,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function betweenThan<
	GenericValue extends number,
	const GenericGreater extends number,
	const GenericLess extends number,
>(
	value: GenericValue,
	greater: GenericGreater & RequireApplyBetweenThan<GenericGreater>,
	less: GenericLess & RequireApplyBetweenThan<GenericLess>,
): value is BetweenThanOutput<GenericValue, GenericGreater, GenericLess>;
```

### Signature directe avec prédicat booléen

```ts
export function betweenThan<
	GenericValue extends number,
	const GenericGreater extends number,
	const GenericLess extends number,
>(
	value: GenericValue,
	greater: GenericGreater & RequireApplyBetweenThanBoolean<GenericGreater>,
	less: GenericLess & RequireApplyBetweenThanBoolean<GenericLess>,
): boolean;
```

Les types auxiliaires représentent les calculs internes de compatibilité. Pour obtenir un prédicat de type, chaque borne doit être un littéral numérique simple, non contraint. Une borne de type `number` utilise la surcharge booléenne et ne produit pas cet affinement.

## Paramètres

- `value` : nombre à vérifier.
- `greater` : borne inférieure.
- `less` : borne supérieure.

## Valeur de retour

Retourne `true` lorsque `value > greater && value < less` et `false` sinon. Les bornes ne sont ni réordonnées ni validées avant la comparaison. Avec des bornes littérales, la branche vraie reçoit les contraintes `GreaterThan` et `LessThan` si nécessaire. Une garantie déjà suffisante est conservée et les membres d’une union dont les bornes sont incompatibles peuvent être écartés. Ces contraintes existent uniquement dans les types et ne modifient pas la valeur.

Les deux bornes sont calculées successivement. Une borne stricte déjà suffisante, ou une borne inclusive située strictement à l’intérieur de l’intervalle, peut éviter l’ajout de la contrainte correspondante. Une contrainte supplémentaire peut rester en intersection avec les contraintes précédentes.

## Exemples complémentaires

### Discriminer une union de valeurs contraintes

La branche vraie écarte les pressions au plus égales à 10 et celles au moins égales à 30. Les pressions déjà strictement comprises entre ces bornes gardent leur type. La plage de 5 à 25 reçoit une borne inférieure stricte, mais conserve sa borne supérieure suffisante. La branche `else` conserve les plages qui peuvent se trouver hors de l’intervalle.

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/betweenThan/constraints.ts-->
```

## Voir aussi

- [DNumber.betweenThanOrEqual](/fr/v1/api/lang/number/betweenThanOrEqual) : comparer avec des bornes inclusives.
- [DNumber.greaterThan](/fr/v1/api/lang/number/greaterThan) : vérifier uniquement une borne inférieure stricte.
