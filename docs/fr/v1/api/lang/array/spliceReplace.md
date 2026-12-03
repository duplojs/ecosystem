---
title: "DArray.spliceReplace | remplace une portion à partir d’un index"
description: "DArray.spliceReplace remplace une portion à partir d’un index."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "spliceDelete"
  link: "/fr/v1/api/lang/array/spliceDelete"
next:
  text: "findAndReplace"
  link: "/fr/v1/api/lang/array/findAndReplace"
---

# spliceReplace

`DArray.spliceReplace` remplace une portion à partir d’un index sans modifier le tableau source.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/spliceReplace.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function spliceReplace<
	GenericElements extends readonly unknown[],
>(
	indexFrom: number,
	elements: GenericElements,
): <GenericArray extends readonly unknown[]>(
	array: GenericArray,
) => (GenericArray[number] | GenericElements[number])[];
```

### Signature directe

```ts
export function spliceReplace<
	GenericArray extends readonly unknown[],
	GenericElements extends readonly unknown[],
>(
	array: GenericArray,
	indexFrom: number,
	elements: GenericElements,
): (GenericArray[number] | GenericElements[number])[];
```

## Paramètres

- `array` : tableau source, qui reste inchangé.
- `indexFrom` : index auquel commence l’opération. Un index négatif est compté depuis la fin.
- `elements` : tableau des éléments de remplacement.

## Valeur de retour

Retourne un nouveau tableau mutable dont les éléments peuvent provenir des deux tableaux. La structure de tuple et les contraintes de longueur ne sont pas conservées.

## Points d’attention

Le nombre d’éléments supprimés est égal à la longueur de `elements`. Si la fin du tableau est atteinte, les éléments restants sont ajoutés. L’index suit les règles de `Array.prototype.splice`.

## Voir aussi

- [DArray.findAndReplace](/fr/v1/api/lang/array/findAndReplace) : remplace le premier élément qui satisfait un prédicat.
