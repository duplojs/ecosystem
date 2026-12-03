---
title: "DArray.findAndSpliceReplace | remplace une portion à partir du premier élément qui satisfait un prédicat"
description: "DArray.findAndSpliceReplace remplace une portion à partir du premier élément qui satisfait un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "findAndSpliceDelete"
  link: "/fr/v1/api/lang/array/findAndSpliceDelete"
next:
  text: "group"
  link: "/fr/v1/api/lang/array/group"
---

# findAndSpliceReplace

`DArray.findAndSpliceReplace` remplace une portion à partir du premier élément qui satisfait un prédicat sans modifier le tableau source.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/findAndSpliceReplace.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function findAndSpliceReplace<
	GenericElements extends readonly unknown[],
>(
	predicate: (
		element: unknown,
		params: FindAndSpliceReplacePredicateFunctionParams,
	) => boolean,
	elements: GenericElements,
): <GenericArray extends readonly unknown[]>(
	array: GenericArray,
) => (GenericArray[number] | GenericElements[number])[] | undefined;
```

### Signature directe

```ts
export function findAndSpliceReplace<
	GenericArray extends readonly unknown[],
	GenericElements extends readonly unknown[],
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: FindAndSpliceReplacePredicateFunctionParams<GenericArray>,
	) => boolean,
	elements: GenericElements,
): (GenericArray[number] | GenericElements[number])[] | undefined;
```

## Paramètres

- `array` : tableau source, qui reste inchangé.
- `predicate` : fonction appelée pour chaque élément, de gauche à droite. Elle reçoit l’élément et un objet contenant son `index` et le tableau source `self`. Le premier résultat vrai détermine la position.
- `elements` : tableau des éléments de remplacement.

## Valeur de retour

Retourne un nouveau tableau mutable, ou `undefined` si aucun élément ne correspond. La structure de tuple et les contraintes de longueur ne sont pas conservées.

## Points d’attention

Le nombre d’éléments supprimés à partir de la correspondance est égal à la longueur de `elements`. Les éléments suivants sont remplacés même s’ils ne satisfont pas le prédicat. Si la fin est atteinte, les éléments restants sont ajoutés.

## Voir aussi

- [DArray.spliceReplace](/fr/v1/api/lang/array/spliceReplace) : remplace une portion à partir d’un index.
