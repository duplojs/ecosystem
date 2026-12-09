---
title: "DObject.to - Référence API Object"
description: "DObject.to construit un objet en appliquant plusieurs fonctions à une même entrée."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "deepOverride"
  link: "/fr/v1/api/lang/object/deepOverride"
next:
  text: "entries"
  link: "/fr/v1/api/lang/object/entries"
---

# to

`DObject.to` construit un objet en appliquant plusieurs fonctions à une même entrée. Chaque clé de la forme définit une propriété du résultat.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/object/to.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function to<
	GenericInput extends unknown,
	GenericShapeObject extends ShapeObject<NoInfer<GenericInput>>,
>(
	shapeObject: ShapeObject<NoInfer<GenericInput>> & GenericShapeObject,
): (
	input: GenericInput,
) => ToOutput<NoInfer<GenericShapeObject>>;
```

### Signature directe

```ts
export function to<
	GenericInput extends unknown,
	GenericShapeObject extends ShapeObject<GenericInput>,
>(
	input: GenericInput,
	shapeObject: DCommon.FixDeepFunctionInfer<
		ShapeObject<GenericInput>,
		GenericShapeObject
	>,
): ToOutput<GenericShapeObject>;
```

### Type auxiliaire

```ts
type ShapeObject<GenericInput extends unknown = unknown> = {
	[Prop in string]?: (input: GenericInput) => unknown;
};
```

`ToOutput` associe ces clés à leurs types de retour. `FixDeepFunctionInfer` facilite l’inférence des fonctions fournies.

## Paramètres

- `input` : valeur transmise à chaque fonction.
- `shapeObject` : objet associant chaque clé de sortie à une fonction qui reçoit `input` et retourne sa valeur.

## Valeur de retour

Retourne un nouvel objet dont chaque propriété contient le résultat de la fonction associée. Son type conserve les clés et les types de retour de ces fonctions. Une fonction facultative peut produire une valeur `undefined`.

## Voir aussi

- [DObject.transformProperties](/fr/v1/api/lang/object/transformProperties) : transformer les propriétés existantes d’un objet.
