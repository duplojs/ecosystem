---
title: "DNumber.sort - Référence API Number"
description: "DNumber.sort trie les nombres d’un tableau dans une nouvelle collection."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "maxOf"
  link: "/fr/v1/api/lang/number/maxOf"
next:
  text: "Number"
  link: "/fr/v1/api/lang/number/"
---

# sort

`DNumber.sort` trie les nombres d’un tableau dans une nouvelle collection.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/number/sort.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function sort<
	GenericArray extends readonly number[],
>(
	type: DCommon.SortType,
): (
	array: GenericArray,
) => SortOutput<GenericArray>;
```

### Signature directe

```ts
export function sort<
	GenericArray extends readonly number[],
>(
	array: GenericArray,
	type: DCommon.SortType,
): SortOutput<GenericArray>;
```

### Type auxiliaire

```ts
type SortOutput<
	GenericArray extends readonly number[],
> = GenericArray extends unknown
	? DArray.ReapplyCompatiblesConstraints<
		GenericArray,
		readonly GenericArray[number][]
	>
	: never;
```

## Paramètres

- `array` : tableau de nombres, éventuellement vide.
- `type` : ordre de tri obligatoire. `"ASC"` trie par ordre croissant et `"DSC"` par ordre décroissant.

## Valeur de retour

Retourne un nouveau tableau en lecture seule contenant les nombres triés. Le tableau d’origine reste inchangé. La forme curifiée retourne une fonction qui effectue le même tri.

Le type conserve les types des éléments et réapplique les contraintes compatibles du tableau, comme les contraintes de longueur. Il ne conserve pas les positions d’un tuple.

## Points d’attention

Le tri compare les nombres par soustraction. À la différence de `Array.prototype.sort()` sans comparateur, il ne les classe pas par ordre lexicographique après conversion en chaînes. La méthode native trie aussi le tableau sur place, alors que `DNumber.sort` travaille sur une copie. Les comparaisons impliquant `NaN` ne définissent pas d’ordre numérique.

## Voir aussi

- [DArray.sort](/fr/v1/api/lang/array/sort) : trier un tableau avec un comparateur personnalisé.
- [DNumber.min](/fr/v1/api/lang/number/min) : obtenir seulement le plus petit nombre.
