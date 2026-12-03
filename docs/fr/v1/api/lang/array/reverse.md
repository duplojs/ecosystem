---
title: "DArray.reverse | inverser un tableau"
description: "DArray.reverse inverse l’ordre des éléments sans modifier le tableau d’origine."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "reduceRight"
  link: "/fr/v1/api/lang/array/reduceRight"
next:
  text: "sort"
  link: "/fr/v1/api/lang/array/sort"
---

# reverse

`DArray.reverse` inverse l’ordre des éléments d’un tableau. Elle permet par exemple de présenter une liste du plus récent au plus ancien sans modifier la liste d’origine.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/reverse.ts-->
```

## Syntaxe

```ts
export function reverse<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
): ReverseOutput<GenericArray>;
```

## Paramètres

- `array` : tableau dont l’ordre doit être inversé.

## Valeur de retour

Retourne un nouveau tableau en ordre inverse. Contrairement à `Array.prototype.reverse`, la fonction ne modifie pas le tableau d’origine. La copie est superficielle : les éléments objets restent les mêmes références.

Le résultat est typé en lecture seule. Les contraintes de longueur compatibles sont conservées, mais l’ordre et les positions d’un tuple ne sont pas représentés dans le type retourné.

## Voir aussi

- [DArray.sort](/fr/v1/api/lang/array/sort) : trier selon une fonction de comparaison.
- [DArray.reduceRight](/fr/v1/api/lang/array/reduceRight) : parcourir de droite à gauche pour construire un résultat.
