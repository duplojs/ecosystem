---
title: "DArray.findAndSpliceInsert | insère des éléments avant le premier élément qui satisfait un prédicat"
description: "DArray.findAndSpliceInsert insère des éléments avant le premier élément qui satisfait un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "findAndReplace"
  link: "/fr/v1/api/lang/array/findAndReplace"
next:
  text: "findAndSpliceDelete"
  link: "/fr/v1/api/lang/array/findAndSpliceDelete"
---

# findAndSpliceInsert

`DArray.findAndSpliceInsert` insère des éléments avant le premier élément qui satisfait un prédicat sans modifier le tableau source.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/findAndSpliceInsert.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function findAndSpliceInsert<
	GenericElements extends readonly unknown[],
>(
	predicate: (
		element: unknown,
		params: FindAndSpliceInsertPredicateFunctionParams,
	) => boolean,
	elements: GenericElements,
): <GenericArray extends readonly unknown[]>(
	array: GenericArray,
) => Extract<FindAndSpliceInsertOutput<GenericArray, GenericElements>, any>;
```

### Signature directe

```ts
export function findAndSpliceInsert<
	GenericArray extends readonly unknown[],
	GenericElements extends readonly unknown[],
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: FindAndSpliceInsertPredicateFunctionParams<GenericArray>,
	) => boolean,
	elements: GenericElements,
): Extract<FindAndSpliceInsertOutput<GenericArray, GenericElements>, any>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source, qui reste inchangé.
- `predicate` : fonction appelée pour chaque élément, de gauche à droite. Elle reçoit l’élément et un objet contenant son `index` et le tableau source `self`. Le premier résultat vrai détermine la position.
- `elements` : tableau des éléments à insérer.

## Valeur de retour

Retourne un nouveau tableau en lecture seule, ou `undefined` si aucun élément ne correspond. La borne minimale connue du tableau source est conservée, mais pas sa borne maximale ni sa structure de tuple.

## Points d’attention

La recherche s’arrête au premier résultat vrai. Les éléments sont insérés avant celui-ci, sans le supprimer.

## Voir aussi

- [DArray.findAndSpliceDelete](/fr/v1/api/lang/array/findAndSpliceDelete) : supprime une portion à partir du premier élément qui satisfait un prédicat.
