---
title: "DArray.concat | ajouter des tableaux à la fin"
description: "DArray.concat ajoute à la fin du tableau source les éléments d’un ou plusieurs tableaux."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "lengthEqual"
  link: "/fr/v1/api/lang/array/lengthEqual"
next:
  text: "prepend"
  link: "/fr/v1/api/lang/array/prepend"
---

# concat

`DArray.concat` ajoute à la fin du tableau source les éléments d’un ou plusieurs tableaux.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/concat.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function concat<
	GenericArray extends readonly unknown[],
	GenericElements extends readonly unknown[],
>(
	elements: GenericElements,
): (
	array: GenericArray,
) => ConcatOutput<GenericArray, GenericElements>;
```

### Signature directe

```ts
export function concat<
	GenericArray extends readonly unknown[],
	GenericElements extends readonly unknown[],
	GenericElementsRest extends readonly unknown[] = [],
>(
	array: GenericArray,
	elements: GenericElements,
	...elementsRest: GenericElementsRest[]
): ConcatOutput<GenericArray, GenericElements, GenericElementsRest[]>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source.
- `elements` : tableau dont les éléments sont ajoutés à la fin.
- `elementsRest` : autres tableaux à ajouter dans l’ordre, dans la forme directe.

## Valeur de retour

Retourne un nouveau tableau en lecture seule contenant les éléments de `array`, puis ceux des tableaux ajoutés. Le type des éléments réunit les types des tableaux fournis. La borne minimale connue de `array` est conservée, sans préserver sa structure de tuple ni sa borne maximale.

## Points d’attention

Le tableau source n’est pas modifié. Chaque tableau fourni contribue ses éléments, sans aplatir les tableaux qu’ils contiennent.

## Voir aussi

- [DArray.prepend](/fr/v1/api/lang/array/prepend) : ajouter des tableaux au début.
- [DArray.push](/fr/v1/api/lang/array/push) : ajouter des valeurs individuelles à la fin.
