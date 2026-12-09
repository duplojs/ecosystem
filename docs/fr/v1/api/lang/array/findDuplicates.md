---
title: "DArray.findDuplicates - Référence API Array"
description: "DArray.findDuplicates recherche les valeurs répétées dans un tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "lastIndexOf"
  link: "/fr/v1/api/lang/array/lastIndexOf"
next:
  text: "at"
  link: "/fr/v1/api/lang/array/at"
---

# findDuplicates

`DArray.findDuplicates` recherche les valeurs répétées dans un tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/findDuplicates.ts-->
```

## Syntaxe

```ts
export function findDuplicates<
	GenericArray extends readonly EligibleDuplicateElement[],
>(
	array: GenericArray,
): undefined | (readonly GenericArray[number][] & MinElements<1>);
```

### Type auxiliaire

```ts
export type EligibleDuplicateElement = (
	| string
	| boolean
	| null
	| number
	| bigint
	| undefined
	| DChrono.TheDate
	| DChrono.TheTime
);
```

## Paramètres

- `array` : tableau de valeurs primitives admissibles ou de valeurs temporelles `TheDate` et `TheTime`.

## Valeur de retour

Retourne un tableau `readonly` contenant chaque valeur répétée une seule fois, dans l’ordre où sa deuxième occurrence est rencontrée. Si aucune valeur ne se répète, retourne `undefined`. Le type du tableau retourné porte la contrainte `MinElements<1>`.

Les valeurs primitives sont comparées selon la sémantique de `Map`, qui considère notamment `NaN` égal à lui-même. Les valeurs temporelles sont comparées par leur représentation sérialisée. Pour celles-ci, le résultat contient la première instance rencontrée.

## Voir aussi

- [DArray.indexOf](/fr/v1/api/lang/array/indexOf) : rechercher la première occurrence d’une valeur.
- [DArray.minElements](/fr/v1/api/lang/array/minElements) : vérifier une contrainte de longueur minimale.
