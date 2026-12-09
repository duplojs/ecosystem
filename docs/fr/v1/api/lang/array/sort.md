---
title: "DArray.sort - Référence API Array"
description: "DArray.sort trie une copie du tableau avec une fonction de comparaison."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "reverse"
  link: "/fr/v1/api/lang/array/reverse"
next:
  text: "from"
  link: "/fr/v1/api/lang/array/from"
---

# sort

`DArray.sort` trie les éléments d’un tableau selon une fonction de comparaison, sans modifier le tableau d’origine. La comparaison est obligatoire, ce qui permet notamment d’exprimer explicitement un ordre numérique.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/sort.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function sort<
	GenericArray extends readonly unknown[],
	GenericElement extends GenericArray[number] = GenericArray[number],
>(
	compareFunction: (
		first: GenericElement,
		second: GenericElement,
	) => number,
): (
	array: GenericArray,
) => SortOutput<GenericArray, GenericElement>;
```

### Signature directe

```ts
export function sort<
	GenericArray extends readonly unknown[],
	GenericElement extends GenericArray[number] = GenericArray[number],
>(
	array: GenericArray,
	compareFunction: (
		first: GenericElement,
		second: GenericElement,
	) => number,
): SortOutput<GenericArray, GenericElement>;
```

## Paramètres

- `array` : tableau à trier.
- `compareFunction` : fonction qui reçoit deux éléments. Un résultat négatif place `first` avant `second`, un résultat positif le place après et zéro les considère égaux pour le tri.

## Valeur de retour

Retourne un nouveau tableau trié. Contrairement à `Array.prototype.sort`, la fonction ne modifie pas le tableau d’origine et exige une fonction de comparaison. La copie est superficielle : les éléments objets restent les mêmes références.

Le résultat est typé en lecture seule. Les contraintes de longueur compatibles sont conservées, mais les positions d’un tuple ne sont pas représentées dans le type retourné.

## Voir aussi

- [DArray.reverse](/fr/v1/api/lang/array/reverse) : inverser l’ordre existant sans comparaison.
- [DArray.filter](/fr/v1/api/lang/array/filter) : sélectionner les éléments avant de les trier.
