---
title: "DArray.prepend | ajouter des tableaux au début"
description: "DArray.prepend ajoute au début du tableau source les éléments d’un ou plusieurs tableaux, dans leur ordre."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "concat"
  link: "/fr/v1/api/lang/array/concat"
next:
  text: "push"
  link: "/fr/v1/api/lang/array/push"
---

# prepend

`DArray.prepend` ajoute au début du tableau source les éléments d’un ou plusieurs tableaux, dans leur ordre.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/array/prepend.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function prepend<
	GenericArrayConstraint extends readonly unknown[],
	GenericElements extends readonly unknown[],
>(
	elements: GenericElements,
): <
	GenericArray extends GenericArrayConstraint,
>(
	array: GenericArray,
) => PrependOutput<GenericArray, GenericElements>;
```

### Signature directe

```ts
export function prepend<
	GenericArray extends readonly unknown[],
	GenericElements extends readonly unknown[],
	GenericElementsRest extends readonly unknown[][],
>(
	array: GenericArray,
	elements: GenericElements,
	...elementsRest: GenericElementsRest
): PrependOutput<GenericArray, GenericElements, GenericElementsRest>;
```

Les types de retour nommés décrivent les garanties indiquées ci-dessous.

## Paramètres

- `array` : tableau source.
- `elements` : premier tableau dont les éléments sont ajoutés au début.
- `elementsRest` : autres tableaux à ajouter dans l’ordre avant `array`, dans la forme directe.

## Valeur de retour

Retourne un nouveau tableau en lecture seule contenant les éléments des tableaux ajoutés, puis ceux de `array`. Le type des éléments réunit les types des tableaux fournis. La borne minimale connue de `array` est conservée, sans préserver sa structure de tuple ni sa borne maximale.

## Points d’attention

Le tableau source n’est pas modifié. Chaque tableau fourni contribue ses éléments, sans aplatir les tableaux qu’ils contiennent.

## Voir aussi

- [DArray.concat](/fr/v1/api/lang/array/concat) : ajouter des tableaux à la fin.
- [DArray.unshift](/fr/v1/api/lang/array/unshift) : ajouter des valeurs individuelles au début.
