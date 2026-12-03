---
title: "DArray.findAndSpliceDelete | supprime une portion à partir du premier élément qui satisfait un prédicat"
description: "DArray.findAndSpliceDelete supprime une portion à partir du premier élément qui satisfait un prédicat."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "findAndSpliceInsert"
  link: "/fr/v1/api/lang/array/findAndSpliceInsert"
next:
  text: "findAndSpliceReplace"
  link: "/fr/v1/api/lang/array/findAndSpliceReplace"
---

# findAndSpliceDelete

`DArray.findAndSpliceDelete` supprime une portion à partir du premier élément qui satisfait un prédicat sans modifier le tableau source.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/findAndSpliceDelete.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function findAndSpliceDelete<
	GenericArray extends readonly unknown[],
>(
	predicate: (
		element: GenericArray[number],
		params: FindAndSpliceDeletePredicateFunctionParams<GenericArray>,
	) => boolean,
	deleteCount: number,
): (
	array: GenericArray,
) => Extract<FindAndSpliceDeleteOutput<GenericArray>, any>;
```

### Signature directe

```ts
export function findAndSpliceDelete<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
	predicate: (
		element: GenericArray[number],
		params: FindAndSpliceDeletePredicateFunctionParams<GenericArray>,
	) => boolean,
	deleteCount: number,
): Extract<FindAndSpliceDeleteOutput<GenericArray>, any>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source, qui reste inchangé.
- `predicate` : fonction appelée pour chaque élément, de gauche à droite. Elle reçoit l’élément et un objet contenant son `index` et le tableau source `self`. Le premier résultat vrai détermine la position.
- `deleteCount` : nombre d’éléments à supprimer à partir du début de la portion. Une valeur négative est traitée comme zéro.

## Valeur de retour

Retourne un nouveau tableau en lecture seule, ou `undefined` si aucun élément ne correspond. La borne maximale connue du tableau source est conservée, mais pas sa borne minimale ni sa structure de tuple.

## Points d’attention

La suppression inclut l’élément trouvé et se poursuit sur les éléments suivants, même s’ils ne satisfont pas le prédicat. Si `deleteCount` vaut zéro, une copie inchangée est retournée lorsqu’une correspondance existe.

## Voir aussi

- [DArray.findAndSpliceReplace](/fr/v1/api/lang/array/findAndSpliceReplace) : remplace une portion à partir du premier élément qui satisfait un prédicat.
