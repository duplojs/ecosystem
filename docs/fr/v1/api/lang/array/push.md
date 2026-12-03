---
title: "DArray.push | ajouter des valeurs à la fin"
description: "DArray.push ajoute une ou plusieurs valeurs à la fin du tableau source."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "prepend"
  link: "/fr/v1/api/lang/array/prepend"
next:
  text: "insert"
  link: "/fr/v1/api/lang/array/insert"
---

# push

`DArray.push` ajoute une ou plusieurs valeurs à la fin du tableau source.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/push.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function push<
	GenericArrayConstraint extends readonly unknown[],
	const GenericValue extends unknown,
>(
	value: GenericValue,
): <
	GenericArray extends GenericArrayConstraint,
>(
	array: GenericArray,
) => PushOutput<GenericArray, GenericValue>;
```

### Signature directe

```ts
export function push<
	GenericArray extends readonly unknown[],
	const GenericValue extends unknown,
	GenericValuesRest extends readonly unknown[],
>(
	array: GenericArray,
	value: GenericValue,
	...valuesRest: GenericValuesRest
): PushOutput<GenericArray, GenericValue, GenericValuesRest>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source.
- `value` : première valeur à ajouter à la fin.
- `valuesRest` : autres valeurs à ajouter dans l’ordre, dans la forme directe.

## Valeur de retour

Retourne un nouveau tableau en lecture seule contenant les éléments de `array` puis les valeurs ajoutées. Le type des éléments réunit leurs types. Une borne minimale connue est augmentée de un, même si plusieurs valeurs sont ajoutées. Une borne maximale connue est augmentée de un lorsque seule `value` est ajoutée. Avec plusieurs valeurs, elle n’est pas conservée. La structure de tuple n’est pas conservée.

## Points d’attention

Le tableau source n’est pas modifié. Contrairement à la méthode native de même nom, la fonction retourne le nouveau tableau plutôt que sa longueur. Une valeur qui est elle-même un tableau est ajoutée comme un seul élément.

## Voir aussi

- [DArray.insert](/fr/v1/api/lang/array/insert) : ajouter une valeur en fournissant le tableau après celle-ci.
- [DArray.concat](/fr/v1/api/lang/array/concat) : ajouter les éléments de tableaux à la fin.
