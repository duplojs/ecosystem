---
title: "DArray.slice - Référence API Array"
description: "DArray.slice extrait une portion du tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "flat"
  link: "/fr/v1/api/lang/array/flat"
next:
  text: "chunk"
  link: "/fr/v1/api/lang/array/chunk"
---

# slice

`DArray.slice` extrait une portion du tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/slice.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function slice<
	GenericArray extends readonly unknown[],
>(
	start?: number,
	end?: number,
): (
	array: GenericArray,
) => GenericArray[number][];
```

### Signature directe

```ts
export function slice<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
	start?: number,
	end?: number,
): GenericArray[number][];
```

## Paramètres

- `array` : tableau source.
- `start` : index de début inclus, facultatif.
- `end` : index de fin exclu, facultatif. Les index négatifs et les valeurs omises suivent les règles de `Array.prototype.slice`.

## Valeur de retour

Retourne un nouveau tableau mutable contenant la portion demandée. Le type des éléments est conservé. Les contraintes de longueur et la structure de tuple du tableau d’origine ne le sont pas.

## Voir aussi

- [DArray.filter](/fr/v1/api/lang/array/filter) : sélectionner les éléments selon un prédicat.
- [DArray.chunk](/fr/v1/api/lang/array/chunk) : découper tout le tableau en portions.
