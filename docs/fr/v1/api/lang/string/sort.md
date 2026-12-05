---
title: "DString.sort | référence API String"
description: "Documentation de DString.sort pour les chaînes de caractères."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "stringify"
  link: "/fr/v1/api/lang/string/stringify"
next:
  text: "sortCompare"
  link: "/fr/v1/api/lang/string/sortCompare"
---

# sort

`DString.sort` trie une copie d'un tableau de chaînes dans l'ordre croissant ou décroissant. Le tableau d'origine reste inchangé.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/string/sort.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function sort<
	GenericArray extends readonly string[],
>(
	type: DCommon.SortType,
): (
	array: GenericArray,
) => SortOutput<GenericArray>;
```

### Signature directe

```ts
export function sort<
	GenericArray extends readonly string[],
>(
	array: GenericArray,
	type: DCommon.SortType,
): SortOutput<GenericArray>;
```

`SortOutput` désigne le tableau de sortie avec les contraintes compatibles de l'entrée réappliquées.

## Paramètres

- `array` : tableau de chaînes, éventuellement en lecture seule.
- `type` : `"ASC"` pour l'ordre croissant ou `"DSC"` pour l'ordre décroissant.

## Valeur de retour

Retourne un nouveau tableau mutable contenant les mêmes éléments triés. Son type conserve l'union des types d'éléments et les contraintes de tableau compatibles, notamment les contraintes de longueur. Il ne conserve pas les positions d'un tuple.

## Points d’attention

L'ordre croissant suit le tri par défaut de `Array.prototype.sort`, selon les unités de code UTF-16. L'ordre décroissant inverse cet ordre au moyen des comparaisons JavaScript `<` et `>`. Ainsi, `"file10"` précède `"file2"` en ordre croissant. Ce tri ne prend ni langue ni options de collation en paramètre et n'utilise pas `DString.sortCompare`.

## Voir aussi

- [DString.sortCompare](/fr/v1/api/lang/string/sortCompare) : comparer des chaînes avec une collation numérique.
- [DArray.sort](/fr/v1/api/lang/array/sort) : trier une copie avec une fonction de comparaison personnalisée.
