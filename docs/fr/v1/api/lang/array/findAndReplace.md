---
title: "DArray.findAndReplace | remplace le premier élément qui satisfait un prédicat"
description: "DArray.findAndReplace remplace le premier élément qui satisfait un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "spliceReplace"
  link: "/fr/v1/api/lang/array/spliceReplace"
next:
  text: "findAndSpliceInsert"
  link: "/fr/v1/api/lang/array/findAndSpliceInsert"
---

# findAndReplace

`DArray.findAndReplace` remplace le premier élément qui satisfait un prédicat sans modifier le tableau source.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/findAndReplace.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function findAndReplace<
	GenericArray extends readonly unknown[],
	GenericValue extends DCommon.AnyValue,
>(
	predicate: (
		element: GenericArray[number],
		params: FindAndReplacePredicateFunctionParams<GenericArray>,
	) => boolean,
	value: GenericValue,
): (
	array: GenericArray,
) => Extract<FindAndReplaceOutput<GenericArray, GenericValue>, any>;
```

### Signature directe

```ts
export function findAndReplace<
	GenericArray extends readonly unknown[],
	GenericValue extends DCommon.AnyValue,
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: FindAndReplacePredicateFunctionParams<GenericArray>,
	) => boolean,
	value: GenericValue,
): Extract<FindAndReplaceOutput<GenericArray, GenericValue>, any>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source, qui reste inchangé.
- `predicate` : fonction appelée pour chaque élément, de gauche à droite. Elle reçoit l’élément et un objet contenant son `index` et le tableau source `self`. Le premier résultat vrai détermine la position.
- `value` : valeur de remplacement.

## Valeur de retour

Retourne un nouveau tableau en lecture seule, ou `undefined` si aucun élément ne correspond. Les contraintes de longueur compatibles sont conservées, mais pas la structure de tuple.

## Points d’attention

Seul le premier élément correspondant est remplacé, même si d’autres satisfont le prédicat.

## Voir aussi

- [DArray.findAndSpliceInsert](/fr/v1/api/lang/array/findAndSpliceInsert) : insère des éléments avant le premier élément qui satisfait un prédicat.
