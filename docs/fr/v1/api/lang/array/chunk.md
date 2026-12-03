---
title: "DArray.chunk | référence API Array"
description: "DArray.chunk découpe le tableau en sous-tableaux de taille limitée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "slice"
  link: "/fr/v1/api/lang/array/slice"
next:
  text: "find"
  link: "/fr/v1/api/lang/array/find"
---

# chunk

`DArray.chunk` découpe le tableau en sous-tableaux de taille limitée.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/chunk.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function chunk<
	GenericArray extends readonly unknown[],
	GenericSize extends number,
>(
	size: GenericSize,
): (
	array: GenericArray,
) => ChunkOutput<GenericArray, GenericSize>;
```

### Signature directe

```ts
export function chunk<
	GenericArray extends readonly unknown[],
	GenericSize extends number,
>(
	array: GenericArray,
	size: GenericSize,
): ChunkOutput<GenericArray, GenericSize>;
```

Le type de résultat interne est décrit dans la section Valeur de retour.

## Paramètres

- `array` : tableau à découper.
- `size` : taille de chaque groupe, arrondie avec `Math.round`.

## Valeur de retour

Retourne un tableau `readonly` de groupes `readonly`. Chaque groupe contient au moins un élément. Le dernier peut être plus court que la taille demandée.

Si TypeScript connaît `size` comme un entier strictement positif, chaque groupe porte également la contrainte `MaxElements<size>`. Si la taille arrondie n’est pas strictement positive, la fonction retourne un tableau vide.

## Voir aussi

- [DArray.slice](/fr/v1/api/lang/array/slice) : extraire une seule portion.
- [DArray.minElements](/fr/v1/api/lang/array/minElements) : vérifier une borne minimale de cardinalité.
