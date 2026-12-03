---
title: "DArray.unshift | ajouter des valeurs au début"
description: "DArray.unshift ajoute une ou plusieurs valeurs au début du tableau source, dans leur ordre."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "insert"
  link: "/fr/v1/api/lang/array/insert"
next:
  text: "pop"
  link: "/fr/v1/api/lang/array/pop"
---

# unshift

`DArray.unshift` ajoute une ou plusieurs valeurs au début du tableau source, dans leur ordre.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/unshift.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function unshift<
	GenericArray extends readonly unknown[],
	const GenericValue extends unknown,
>(
	value: GenericValue,
): (
	array: GenericArray,
) => UnshiftOutput<GenericArray, GenericValue>;
```

### Signature directe

```ts
export function unshift<
	GenericArray extends readonly unknown[],
	const GenericValue extends unknown,
	GenericValuesRest extends readonly unknown[],
>(
	array: GenericArray,
	value: GenericValue,
	...valuesRest: GenericValuesRest
): UnshiftOutput<GenericArray, GenericValue, GenericValuesRest>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source.
- `value` : première valeur à ajouter au début.
- `valuesRest` : autres valeurs à ajouter dans l’ordre, dans la forme directe.

## Valeur de retour

Retourne un nouveau tableau en lecture seule contenant les valeurs ajoutées puis les éléments de `array`. Le type des éléments réunit leurs types. La borne minimale connue de `array` est conservée, sans préserver sa structure de tuple ni sa borne maximale.

## Points d’attention

Le tableau source n’est pas modifié. Contrairement à la méthode native de même nom, la fonction retourne le nouveau tableau plutôt que sa longueur. Une valeur qui est elle-même un tableau est ajoutée comme un seul élément.

## Voir aussi

- [DArray.prepend](/fr/v1/api/lang/array/prepend) : ajouter les éléments de tableaux au début.
- [DArray.push](/fr/v1/api/lang/array/push) : ajouter des valeurs à la fin.
