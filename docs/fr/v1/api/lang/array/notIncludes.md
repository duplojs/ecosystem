---
title: "DArray.notIncludes - Référence API Array"
description: "DArray.notIncludes vérifie si une valeur est absente d’un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "includes"
  link: "/fr/v1/api/lang/array/includes"
next:
  text: "every"
  link: "/fr/v1/api/lang/array/every"
---

# notIncludes

`DArray.notIncludes` vérifie si une valeur est absente d’un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/notIncludes.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function notIncludes<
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
export function notIncludes<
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

Retourne `true` si la valeur est absente, sinon `false`. La comparaison suit `Array.prototype.includes` : notamment, `NaN` correspond à `NaN` et les objets sont comparés par identité. Le résultat ne discrimine pas le type.

## Voir aussi

- [DArray.includes](/fr/v1/api/lang/array/includes) : vérifier la présence d’une valeur.
