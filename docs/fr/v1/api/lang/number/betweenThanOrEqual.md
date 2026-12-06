---
title: "DNumber.betweenThanOrEqual | référence API Number"
description: "DNumber.betweenThanOrEqual vérifie qu’un nombre est compris entre deux bornes incluses."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "betweenThan"
  link: "/fr/v1/api/lang/number/betweenThan"
next:
  text: "isPositive"
  link: "/fr/v1/api/lang/number/isPositive"
---

# betweenThanOrEqual

`DNumber.betweenThanOrEqual` vérifie qu’un nombre est compris entre deux bornes incluses.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/betweenThanOrEqual/index.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function betweenThanOrEqual<
	GenericValue extends number,
	const GenericGreater extends number,
	const GenericLess extends number,
>(
	greater: GenericGreater & RequireApplyBetweenThanOrEqual<GenericGreater>,
	less: GenericLess & RequireApplyBetweenThanOrEqual<GenericLess>,
): (
	value: GenericValue,
) => value is BetweenThanOrEqualOutput<GenericValue, GenericGreater, GenericLess>;
```

### Signature curifiée avec prédicat booléen

```ts
export function betweenThanOrEqual<
	GenericValue extends number,
	const GenericGreater extends number,
	const GenericLess extends number,
>(
	greater: GenericGreater & RequireApplyBetweenThanOrEqualBoolean<GenericGreater>,
	less: GenericLess & RequireApplyBetweenThanOrEqualBoolean<GenericLess>,
): (
	value: GenericValue,
) => boolean;
```

### Signature directe avec prédicat de type

```ts
export function betweenThanOrEqual<
	GenericValue extends number,
	const GenericGreater extends number,
	const GenericLess extends number,
>(
	value: GenericValue,
	greater: GenericGreater & RequireApplyBetweenThanOrEqual<GenericGreater>,
	less: GenericLess & RequireApplyBetweenThanOrEqual<GenericLess>,
): value is BetweenThanOrEqualOutput<GenericValue, GenericGreater, GenericLess>;
```

### Signature directe avec prédicat booléen

```ts
export function betweenThanOrEqual<
	GenericValue extends number,
	const GenericGreater extends number,
	const GenericLess extends number,
>(
	value: GenericValue,
	greater: GenericGreater & RequireApplyBetweenThanOrEqualBoolean<GenericGreater>,
	less: GenericLess & RequireApplyBetweenThanOrEqualBoolean<GenericLess>,
): boolean;
```

Les types auxiliaires représentent les calculs internes de compatibilité. Pour obtenir un prédicat de type, chaque borne doit être un littéral numérique simple, non contraint. Une borne de type `number` utilise la surcharge booléenne et ne produit pas cet affinement.

## Paramètres

- `value` : nombre à vérifier.
- `greater` : borne inférieure.
- `less` : borne supérieure.

## Valeur de retour

Retourne `true` lorsque `value >= greater && value <= less` et `false` sinon. Les bornes ne sont ni réordonnées ni validées avant la comparaison. Avec des bornes littérales, la branche vraie reçoit les contraintes `GreaterThanOrEqual` et `LessThanOrEqual` si nécessaire. Une garantie déjà suffisante est conservée et les membres d’une union dont les bornes sont incompatibles peuvent être écartés. Ces contraintes existent uniquement dans les types et ne modifient pas la valeur.

Les deux bornes sont calculées successivement. Une borne existante stricte ou inclusive au moins aussi exigeante peut éviter l’ajout de la contrainte correspondante. Une contrainte supplémentaire peut rester en intersection avec les contraintes précédentes.

## Exemples complémentaires

### Discriminer une union de valeurs contraintes

La branche vraie écarte les valeurs strictement inférieures à 20 et celles strictement supérieures à 80. La plage de 30 à 70 conserve ses garanties suffisantes. La plage de 10 à 50 reçoit `GreaterThanOrEqual<20>` et conserve sa borne supérieure. La branche `else` conserve les plages qui peuvent être hors de l’intervalle.

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/betweenThanOrEqual/constraints.ts-->
```

### Utiliser l’intervalle dans un pipe

`DCommon.when` appelle la transformation seulement si le score appartient à l’intervalle. Dans le cas contraire, il conserve le nombre initial.

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/betweenThanOrEqual/composition.ts-->
```

## Voir aussi

- [DNumber.betweenThan](/fr/v1/api/lang/number/betweenThan) : comparer avec des bornes strictes.
- [DNumber.lessThanOrEqual](/fr/v1/api/lang/number/lessThanOrEqual) : vérifier uniquement une borne supérieure inclusive.
