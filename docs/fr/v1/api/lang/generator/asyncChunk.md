---
title: "DGenerator.asyncChunk | découper une séquence asynchrone"
description: "DGenerator.asyncChunk découpe un itérable synchrone ou asynchrone en groupes successifs."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "chunk"
  link: "/fr/v1/api/lang/generator/chunk"
next:
  text: "group"
  link: "/fr/v1/api/lang/generator/group"
---

# asyncChunk

`DGenerator.asyncChunk` découpe un itérable synchrone ou asynchrone en groupes successifs.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/asyncChunk.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function asyncChunk<
	const GenericItem extends unknown,
	GenericSize extends number,
>(
	size: GenericSize,
): (
	iterator: AsyncIterable<GenericItem> | Iterable<GenericItem>,
) => AsyncChunkOutput<GenericItem, GenericSize>;
```

### Signature directe

```ts
export function asyncChunk<
	const GenericItem extends unknown,
	GenericSize extends number,
>(
	iterator: AsyncIterable<GenericItem> | Iterable<GenericItem>,
	size: GenericSize,
): AsyncChunkOutput<GenericItem, GenericSize>;
```

Le type de résultat interne est décrit dans la section Valeur de retour.

## Paramètres

- `iterator` : itérable synchrone ou asynchrone.
- `size` : taille de chaque groupe, arrondie avec `Math.round`.

## Valeur de retour

Retourne un générateur asynchrone de tableaux `readonly` non vides. Les valeurs sont consommées progressivement pour remplir chaque groupe. Le dernier peut être plus court. Si la taille arrondie n’est pas strictement positive, aucun groupe n’est produit et la source n’est pas consommée.

Chaque groupe porte la contrainte `MinElements<1>`. Si TypeScript connaît `size` comme un entier strictement positif, il porte aussi `MaxElements<size>`.

## Voir aussi

- [DGenerator.chunk](/fr/v1/api/lang/generator/chunk) : utiliser la variante synchrone.
- [DArray.from](/fr/v1/api/lang/array/from) : collecter les valeurs produites dans un tableau.
