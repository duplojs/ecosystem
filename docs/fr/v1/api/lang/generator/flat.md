---
title: "DGenerator.flat | aplatir les itérables imbriqués"
description: "DGenerator.flat aplatit les objets itérables imbriqués dans une séquence synchrone."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "asyncConcat"
  link: "/fr/v1/api/lang/generator/asyncConcat"
next:
  text: "asyncFlat"
  link: "/fr/v1/api/lang/generator/asyncFlat"
---

# flat

`DGenerator.flat` aplatit les objets itérables imbriqués dans une séquence synchrone.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/generator/flat.ts-->
```

## Syntaxe

```ts
export function flat<
	const GenericItem extends unknown,
	const GenericDepth extends number = 1,
>(
	iterator: Iterable<GenericItem>,
	depth?: GenericDepth,
): Generator<
	FlatIterator<GenericItem, GenericDepth>,
	void,
	unknown
>;
```

## Paramètres

- `iterator` : itérable source.
- `depth` : profondeur d’aplatissement, par défaut `1`.

## Valeur de retour

Retourne un générateur synchrone qui parcourt progressivement les objets itérables imbriqués. Une profondeur de `0` conserve les valeurs telles quelles. Les chaînes primitives restent des valeurs entières, même si elles sont itérables.

Si TypeScript connaît une profondeur entière positive ou nulle, il déduit le type des valeurs aplaties jusqu’à 250 niveaux. Sinon, le type produit est `unknown`. Cette limite est uniquement statique.

## Voir aussi

- [DGenerator.asyncFlat](/fr/v1/api/lang/generator/asyncFlat) : utiliser la variante asynchrone.
- [DArray.from](/fr/v1/api/lang/array/from) : collecter les valeurs produites dans un tableau.
