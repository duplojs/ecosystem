---
title: "DGenerator.filter | sélectionner les valeurs"
description: "DGenerator.filter conserve les valeurs d’un itérable synchrone qui satisfont un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncMap"
  link: "/fr/v1/api/lang/generator/asyncMap"
next:
  text: "asyncFilter"
  link: "/fr/v1/api/lang/generator/asyncFilter"
---

# filter

`DGenerator.filter` conserve les valeurs d’un itérable synchrone qui satisfont un prédicat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/filter.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function filter<
	const GenericItem extends unknown,
	const GenericOutput extends GenericItem,
>(
	predicate: (
		item: GenericItem,
		params: FilterParams<GenericItem>,
	) => item is GenericOutput,
): (
	iterator: Iterable<GenericItem>,
) => Generator<GenericOutput, unknown, unknown>;
```

### Signature curifiée avec prédicat booléen

```ts
export function filter<
	const GenericItem extends unknown,
>(
	predicate: (
		item: GenericItem,
		params: FilterParams<GenericItem>,
	) => boolean,
): (
	iterator: Iterable<GenericItem>,
) => Generator<GenericItem, unknown, unknown>;
```

### Signature directe avec prédicat de type

```ts
export function filter<
	const GenericItem extends unknown,
	const GenericOutput extends GenericItem,
>(
	iterator: Iterable<GenericItem>,
	predicate: (
		item: GenericItem,
		params: FilterParams<GenericItem>,
	) => item is GenericOutput,
): Generator<GenericOutput, unknown, unknown>;
```

### Signature directe avec prédicat booléen

```ts
export function filter<
	const GenericItem extends unknown,
>(
	iterator: Iterable<GenericItem>,
	predicate: (
		item: GenericItem,
		params: FilterParams<GenericItem>,
	) => boolean,
): Generator<GenericItem, unknown, unknown>;
```

### Type auxiliaire

```ts
export interface FilterParams<
	GenericItem extends unknown = unknown,
> {
	index: number;
	self: Iterable<GenericItem>;
}
```

## Paramètres

- `iterator` : itérable source.
- `predicate` : fonction qui reçoit la valeur et un objet contenant son `index` dans la source et l’itérable d’origine dans `self`. Elle indique si la valeur est conservée.

## Valeur de retour

Retourne un générateur synchrone qui produit progressivement les valeurs acceptées, dans leur ordre d’origine. Un prédicat de type affine le type des valeurs produites. L’index compte aussi les valeurs rejetées.

## Voir aussi

- [DGenerator.asyncFilter](/fr/v1/api/lang/generator/asyncFilter) : utiliser la variante asynchrone.
- [DArray.from](/fr/v1/api/lang/array/from) : collecter les valeurs produites dans un tableau.
