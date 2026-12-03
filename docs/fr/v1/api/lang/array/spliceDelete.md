---
title: "DArray.spliceDelete | supprime une portion à partir d’un index"
description: "DArray.spliceDelete supprime une portion à partir d’un index."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "spliceInsert"
  link: "/fr/v1/api/lang/array/spliceInsert"
next:
  text: "spliceReplace"
  link: "/fr/v1/api/lang/array/spliceReplace"
---

# spliceDelete

`DArray.spliceDelete` supprime une portion à partir d’un index sans modifier le tableau source.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/spliceDelete.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function spliceDelete(
	indexTo: number,
	deleteCount: number,
): <GenericArray extends readonly unknown[]>(
	array: GenericArray,
) => SpliceDeleteOutput<GenericArray>;
```

### Signature directe

```ts
export function spliceDelete<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
	indexTo: number,
	deleteCount: number,
): SpliceDeleteOutput<GenericArray>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source, qui reste inchangé.
- `indexTo` : index du premier élément à supprimer. Un index négatif est compté depuis la fin.
- `deleteCount` : nombre d’éléments à supprimer à partir du début de la portion. Une valeur négative est traitée comme zéro.

## Valeur de retour

Retourne un nouveau tableau en lecture seule contenant les éléments restants. La borne maximale connue du tableau source est conservée, mais pas sa borne minimale ni sa structure de tuple.

## Points d’attention

L’index et le nombre suivent les règles de `Array.prototype.splice`. Si l’index atteint ou dépasse la fin, aucun élément n’est supprimé. La fonction retourne le tableau restant, contrairement à `splice` qui retourne les éléments retirés.

## Voir aussi

- [DArray.spliceReplace](/fr/v1/api/lang/array/spliceReplace) : remplace une portion à partir d’un index.
