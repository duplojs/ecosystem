---
title: "DArray.shift | retirer le premier élément"
description: "DArray.shift retire le premier élément du tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "pop"
  link: "/fr/v1/api/lang/array/pop"
next:
  text: "set"
  link: "/fr/v1/api/lang/array/set"
---

# shift

`DArray.shift` retire le premier élément du tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/shift.ts-->
```

## Syntaxe

```ts
export function shift<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
): ShiftOutput<GenericArray>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source.

## Valeur de retour

Retourne un nouveau tableau en lecture seule contenant les éléments restants. Un tableau vide donne un tableau vide. La borne maximale connue est conservée, sans préserver la borne minimale ni la structure de tuple.

## Points d’attention

Le tableau source n’est pas modifié. Contrairement à la méthode native de même nom, la fonction retourne le tableau restant plutôt que l’élément retiré.

## Voir aussi

- [DArray.pop](/fr/v1/api/lang/array/pop) : retirer le dernier élément.
- [DArray.first](/fr/v1/api/lang/array/first) : lire le premier élément.
