---
title: "DTuple.map | transformer un tuple"
description: "DTuple.map transforme les éléments d’un tuple non vide en conservant sa structure."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "from"
  link: "/fr/v1/api/lang/tuple/from"
next:
  text: "Tuple"
  link: "/fr/v1/api/lang/tuple/"
---

# map

`DTuple.map` transforme chaque élément d’un tuple non vide. Le résultat conserve les positions garanties et l’éventuel reste variable du tuple.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/tuple/map.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function map<
	const GenericTuple extends DCommon.AnyTuple,
	GenericOutput extends unknown,
>(
	theFunction: (
		element: GenericTuple[number],
		params: MapTheFunctionParams<GenericTuple>,
	) => GenericOutput,
): (
	tuple: GenericTuple,
) => Map<GenericTuple, GenericOutput>;
```

### Signature directe

```ts
export function map<
	const GenericTuple extends DCommon.AnyTuple,
	GenericOutput extends unknown,
>(
	tuple: GenericTuple,
	theFunction: (
		element: GenericTuple[number],
		params: MapTheFunctionParams<GenericTuple>,
	) => GenericOutput,
): Map<GenericTuple, GenericOutput>;
```

### Type auxiliaire

```ts
export interface MapTheFunctionParams<
	GenericTuple extends DCommon.AnyTuple,
> {
	index: number;
	self: GenericTuple;
}
```

`DCommon.AnyTuple` représente un tuple avec au moins un élément. `Map` décrit la structure du résultat présentée ci-dessous.

## Paramètres

- `tuple` : tuple à transformer, dont au moins une position est garantie par le type.
- `theFunction` : fonction appelée pour chaque élément. Elle reçoit l’élément courant, puis un objet contenant son `index` et le tuple d’origine dans `self`. Sa valeur de retour remplace l’élément dans le résultat.

## Valeur de retour

Retourne un nouveau tuple `readonly`, sans modifier la source. Il possède le même nombre d’éléments à l’exécution. Son type conserve les positions obligatoires et un éventuel reste variable.

Chaque position du résultat utilise le même type de retour de `theFunction`. Le type de l’élément reçu par cette fonction est l’union des types des éléments du tuple. Le résultat ne préserve donc pas une relation distincte entre chaque position et son type initial.

Contrairement à `DArray.map`, qui accepte tout tableau et conserve ses contraintes de longueur compatibles, `DTuple.map` exige un tuple non vide et conserve ses positions garanties dans le type.

## Voir aussi

- [DTuple.from](/fr/v1/api/lang/tuple/from) : obtenir des positions garanties à partir des contraintes d’un tableau.
- [DArray.map](/fr/v1/api/lang/array/map) : transformer les éléments d’un tableau de longueur quelconque.
- [DString.join](/fr/v1/api/lang/string/join) : réunir les chaînes du tuple transformé.
