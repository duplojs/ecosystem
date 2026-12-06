---
title: "DGenerator.asyncFlat | aplatir les itérables asynchrones"
description: "DGenerator.asyncFlat aplatit les objets itérables synchrones ou asynchrones imbriqués."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "flat"
  link: "/fr/v1/api/lang/generator/flat"
next:
  text: "chunk"
  link: "/fr/v1/api/lang/generator/chunk"
---

# asyncFlat

`DGenerator.asyncFlat` aplatit les objets itérables synchrones ou asynchrones imbriqués.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/asyncFlat.ts-->
```

## Syntaxe

```ts
export function asyncFlat<
	const GenericItem extends unknown,
	const GenericDepth extends number = 1,
>(
	iterator: AsyncIterable<GenericItem> | Iterable<GenericItem>,
	depth?: GenericDepth,
): AsyncGenerator<
	FlatAsyncIterator<GenericItem, GenericDepth>,
	void,
	unknown
>;
```

## Paramètres

- `iterator` : itérable synchrone ou asynchrone.
- `depth` : profondeur d’aplatissement, par défaut `1`.

## Valeur de retour

Retourne un générateur asynchrone qui parcourt progressivement les objets itérables imbriqués, synchrones ou asynchrones. Les valeurs sont attendues avant leur examen. Une profondeur de `0` conserve les valeurs résolues sans aplatir leurs itérables. Les chaînes primitives restent entières.

Si TypeScript connaît une profondeur entière positive ou nulle, il déduit le type des valeurs aplaties jusqu’à 250 niveaux. Sinon, le type produit est `unknown`. Cette limite est uniquement statique.

## Voir aussi

- [DGenerator.flat](/fr/v1/api/lang/generator/flat) : utiliser la variante synchrone.
- [DArray.from](/fr/v1/api/lang/array/from) : collecter les valeurs produites dans un tableau.
