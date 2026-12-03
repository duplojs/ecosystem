---
title: "DArray.pop | retirer le dernier élément"
description: "DArray.pop retire le dernier élément du tableau."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "unshift"
  link: "/fr/v1/api/lang/array/unshift"
next:
  text: "shift"
  link: "/fr/v1/api/lang/array/shift"
---

# pop

`DArray.pop` retire le dernier élément du tableau.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/pop.ts-->
```

## Syntaxe

```ts
export function pop<
	GenericArray extends readonly unknown[],
>(
	array: GenericArray,
): PopOutput<GenericArray>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source.

## Valeur de retour

Retourne un nouveau tableau en lecture seule contenant les éléments restants. Un tableau vide donne un tableau vide. La borne maximale connue est conservée, sans préserver la borne minimale ni la structure de tuple.

## Points d’attention

Le tableau source n’est pas modifié. Contrairement à la méthode native de même nom, la fonction retourne le tableau restant plutôt que l’élément retiré.

## Voir aussi

- [DArray.shift](/fr/v1/api/lang/array/shift) : retirer le premier élément.
- [DArray.last](/fr/v1/api/lang/array/last) : lire le dernier élément.
