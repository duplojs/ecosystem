---
title: "DArray.filter | référence API Array"
description: "DArray.filter filtre les éléments selon un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "Array"
  link: "/fr/v1/api/lang/array/"
next:
  text: "select"
  link: "/fr/v1/api/lang/array/select"
---

# filter

`DArray.filter` conserve les éléments qui satisfont une condition.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/filter.ts-->
```

## Syntaxe

### Signature curifiée avec prédicat de type

```ts
export function filter<
	GenericArray extends readonly unknown[],
	GenericElement extends GenericArray[number],
>(
	predicate: (
		element: GenericArray[number],
		params: FilterPredicateFunctionParams<GenericArray>,
	) => element is GenericElement,
): (
	array: GenericArray,
) => FilterOutput<GenericArray, GenericElement>;
```

### Signature curifiée avec prédicat booléen

```ts
export function filter<
	GenericArray extends readonly unknown[],
>(
	predicate: (
		element: GenericArray[number],
		params: FilterPredicateFunctionParams<GenericArray>,
	) => boolean,
): (
	array: GenericArray,
) => FilterOutput<GenericArray>;
```

### Signature directe avec prédicat de type

```ts
export function filter<
	GenericArray extends readonly unknown[],
	GenericElement extends GenericArray[number],
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: FilterPredicateFunctionParams<GenericArray>,
	) => element is GenericElement,
): FilterOutput<GenericArray, GenericElement>;
```

### Signature directe avec prédicat booléen

```ts
export function filter<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: FilterPredicateFunctionParams<GenericArray>,
	) => boolean,
): FilterOutput<GenericArray>;
```

### Types auxiliaires

Le type de résultat non exporté est décrit dans la section Valeur de retour.

```ts
export interface FilterPredicateFunctionParams<
	GenericArray extends readonly unknown[] = readonly unknown[],
> {
	index: number;
	self: GenericArray;
}
```

## Paramètres

- `array` : tableau à filtrer.
- `predicate` : fonction qui indique si un élément doit être conservé. Elle reçoit l’élément courant, puis un objet contenant son `index` et le tableau d’origine dans `self`.

## Valeur de retour

Retourne un nouveau tableau `readonly` contenant les éléments pour lesquels `predicate` renvoie `true`.

Si `predicate` est un prédicat de type, le type des éléments reflète cette vérification. La contrainte `MaxElements` est conservée. La contrainte `MinElements` ne l’est pas, car aucun élément ne peut être retenu.

## Voir aussi

- [DArray.select](/fr/v1/api/lang/array/select) : sélectionner et transformer en une étape.
- [DArray.find](/fr/v1/api/lang/array/find) : obtenir uniquement le premier élément correspondant.
