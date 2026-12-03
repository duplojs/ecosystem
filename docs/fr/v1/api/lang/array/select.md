---
title: "DArray.select | référence API Array"
description: "DArray.select sélectionne et transforme certains éléments en une seule passe."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "filter"
  link: "/fr/v1/api/lang/array/filter"
next:
  text: "map"
  link: "/fr/v1/api/lang/array/map"
---

# select

`DArray.select` sélectionne et transforme certains éléments en une seule passe.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/select.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function select<
	GenericArray extends readonly unknown[],
	GenericSelectValue extends SelectValueSelect,
>(
	theFunction: (
		params: SelectTheFunctionParams<GenericArray>,
	) => GenericSelectValue | SelectValueSkip,
): (
	array: GenericArray,
) => GenericSelectValue["-select"][];
```

### Signature directe

```ts
export function select<
	GenericArray extends readonly unknown[],
	GenericSelectValue extends SelectValueSelect,
>(
	array: GenericArray,
	theFunction: (
		params: SelectTheFunctionParams<GenericArray>,
	) => GenericSelectValue | SelectValueSkip,
): GenericSelectValue["-select"][];
```

### Types auxiliaires

```ts
export interface SelectValueSelect<
	GenericOutput extends unknown = unknown,
> {
	"-select": GenericOutput;
}

export interface SelectTheFunctionParams<
	GenericArray extends readonly unknown[],
> {
	element: GenericArray[number];
	index: number;
	self: GenericArray;
	skip(): SelectValueSkip;
	select<
		GenericOutput extends DCommon.AnyValue = DCommon.AnyValue,
	>(output: GenericOutput): SelectValueSelect<
		GenericOutput
	>;
}

export interface SelectValueSkip {
	"-skip": null;
}
```

## Paramètres

- `array` : tableau à parcourir.
- `theFunction` : fonction qui choisit quoi faire de chaque élément. Elle reçoit un objet contenant l’élément courant dans `element`, son `index`, le tableau d’origine dans `self`, ainsi que les fonctions `select` et `skip`. Retournez `select(value)` pour ajouter une valeur au résultat ou `skip()` pour ignorer l’élément.

## Valeur de retour

Retourne un nouveau tableau contenant les valeurs passées à `select`, dans l’ordre du parcours. Le type des éléments est déduit de ces valeurs. Le tableau retourné est mutable.

## Voir aussi

- [DArray.filter](/fr/v1/api/lang/array/filter) : conserver les éléments sans les transformer.
- [DArray.flatMap](/fr/v1/api/lang/array/flatMap) : produire zéro, une ou plusieurs valeurs par élément.
