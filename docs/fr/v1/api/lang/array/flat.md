---
title: "DArray.flat - Référence API Array"
description: "DArray.flat aplatit les tableaux imbriqués selon la profondeur indiquée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "flatMap"
  link: "/fr/v1/api/lang/array/flatMap"
next:
  text: "slice"
  link: "/fr/v1/api/lang/array/slice"
---

# flat

`DArray.flat` aplatit les tableaux imbriqués selon la profondeur indiquée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/flat.ts-->
```

## Syntaxe

```ts
export function flat<
	const GenericArray extends readonly unknown[],
	const GenericDepth extends number = 1,
>(
	array: GenericArray,
	depth?: GenericDepth,
): FlatOutput<GenericArray, GenericDepth>;
```

Le type de résultat interne est décrit dans la section Valeur de retour.

## Paramètres

- `array` : tableau à aplatir.
- `depth` : nombre de niveaux à aplatir, par défaut `1`.

## Valeur de retour

Retourne un nouveau tableau `readonly` contenant les éléments après aplatissement.

Lorsque TypeScript connaît la profondeur comme un entier positif ou nul, il déduit le type des éléments après aplatissement. Dans les autres cas, le type des éléments est `unknown`. Cette limite de typage ne vérifie pas la profondeur au runtime.

## Voir aussi

- [DArray.flatMap](/fr/v1/api/lang/array/flatMap) : transformer les éléments avant de les aplatir.
