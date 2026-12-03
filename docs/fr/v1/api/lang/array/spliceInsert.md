---
title: "DArray.spliceInsert | insère des éléments avant un index"
description: "DArray.spliceInsert insère des éléments avant un index."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "copyWithin"
  link: "/fr/v1/api/lang/array/copyWithin"
next:
  text: "spliceDelete"
  link: "/fr/v1/api/lang/array/spliceDelete"
---

# spliceInsert

`DArray.spliceInsert` insère des éléments avant un index sans modifier le tableau source.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/spliceInsert.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function spliceInsert<
	GenericElements extends readonly unknown[],
>(
	indexFrom: number,
	elements: GenericElements,
): <GenericArray extends readonly unknown[]>(
	array: GenericArray,
) => SpliceInsertOutput<GenericArray, GenericElements>;
```

### Signature directe

```ts
export function spliceInsert<
	GenericArray extends readonly unknown[],
	GenericElements extends readonly unknown[],
>(
	array: GenericArray,
	indexFrom: number,
	elements: GenericElements,
): SpliceInsertOutput<GenericArray, GenericElements>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source, qui reste inchangé.
- `indexFrom` : index auquel commence l’opération. Un index négatif est compté depuis la fin.
- `elements` : tableau des éléments à insérer.

## Valeur de retour

Retourne un nouveau tableau en lecture seule dont les éléments peuvent provenir des deux tableaux. La borne minimale connue du tableau source est conservée, mais pas sa borne maximale ni sa structure de tuple.

## Points d’attention

L’index suit les règles de `Array.prototype.splice` : au-delà de la fin, l’insertion se fait à la fin et, avant le début, elle se fait au début.

## Voir aussi

- [DArray.spliceDelete](/fr/v1/api/lang/array/spliceDelete) : supprime une portion à partir d’un index.
