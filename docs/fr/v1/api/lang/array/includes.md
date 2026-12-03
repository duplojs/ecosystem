---
title: "DArray.includes | référence API Array"
description: "DArray.includes vérifie si un tableau contient une valeur."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isLastIndex"
  link: "/fr/v1/api/lang/array/isLastIndex"
next:
  text: "notIncludes"
  link: "/fr/v1/api/lang/array/notIncludes"
---

# includes

`DArray.includes` vérifie si un tableau contient une valeur.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/includes.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function includes<
	GenericArray extends readonly unknown[],
	GenericValue extends GenericArray[number],
>(
	value: GenericValue,
): (
	array: GenericArray,
) => boolean;
```

### Signature directe

```ts
export function includes<
	GenericArray extends readonly unknown[],
	GenericValue extends GenericArray[number],
>(
	array: GenericArray,
	value: GenericValue,
): boolean;
```

## Paramètres

- `array` : tableau à parcourir.
- `value` : valeur recherchée, compatible avec le type des éléments.

## Valeur de retour

Retourne `true` si une valeur est présente, sinon `false`. La comparaison suit `Array.prototype.includes` : notamment, `NaN` correspond à `NaN` et les objets sont comparés par identité. Le résultat ne discrimine pas le type.

## Voir aussi

- [DArray.notIncludes](/fr/v1/api/lang/array/notIncludes) : vérifier l’absence d’une valeur.
- [DArray.some](/fr/v1/api/lang/array/some) : rechercher selon un prédicat.
