---
title: "DArray.copyWithin | copie une plage vers une autre position du tableau"
description: "DArray.copyWithin copie une plage vers une autre position du tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "fillAll"
  link: "/fr/v1/api/lang/array/fillAll"
next:
  text: "spliceInsert"
  link: "/fr/v1/api/lang/array/spliceInsert"
---

# copyWithin

`DArray.copyWithin` copie une plage vers une autre position du tableau sans modifier le tableau source.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/copyWithin.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function copyWithin<
	GenericArray extends readonly unknown[],
>(
	target: number,
	start: number,
	end?: number,
): (
	array: GenericArray,
) => CopyWithinOutput<GenericArray>;
```

### Signature directe

```ts
export function copyWithin<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
	target: number,
	start: number,
	end?: number,
): CopyWithinOutput<GenericArray>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source, qui reste inchangé.
- `target` : index de destination, négatif pour compter depuis la fin.
- `start` : index de début inclus. Un index négatif est compté depuis la fin.
- `end` : index de fin exclu, facultatif. Par défaut, la copie va jusqu’à la fin du tableau. Un index négatif est compté depuis la fin.

## Valeur de retour

Retourne un nouveau tableau en lecture seule contenant les mêmes types d’éléments. Les contraintes de longueur compatibles sont conservées, mais pas la structure de tuple.

## Points d’attention

La plage `[start, end)` écrase les éléments à partir de `target`, sans modifier la longueur. `end` est facultatif et vaut par défaut la longueur du tableau. Les bornes suivent les règles de `Array.prototype.copyWithin`, y compris pour les plages qui se chevauchent.

## Voir aussi

- [DArray.spliceInsert](/fr/v1/api/lang/array/spliceInsert) : insère des éléments avant un index.
