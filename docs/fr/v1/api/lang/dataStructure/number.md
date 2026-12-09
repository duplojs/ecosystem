---
title: "DDataStructure.number - Référence API DataStructure"
description: "DDataStructure.number construit une structure décrivant un nombre fini."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "string"
  link: "/fr/v1/api/lang/dataStructure/string"
next:
  text: "bigint"
  link: "/fr/v1/api/lang/dataStructure/bigint"
---

# number

`DDataStructure.number` construit une structure qui décrit un nombre fini. La validation accepte les nombres finis, entiers ou décimaux. Elle refuse `NaN`, `Infinity` et `-Infinity`, bien que TypeScript les considère comme des `number`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/number.ts-->
```

## Syntaxe

```ts
export function number<
	const GenericConstraints extends readonly Constraint<number>[] = readonly [],
>(
	constraints?: GenericConstraints,
): NoInfer<TypeStructure<number, readonly [...GenericConstraints]>>;
```

## Paramètres

- `constraints` : contraintes supplémentaires compatibles avec `number`. Par défaut, aucune contrainte n'est appliquée.

## Valeur de retour

Retourne une `TypeStructure` représentant `number` et conservant les contraintes fournies. `StructureValue` permet d'obtenir le type des valeurs validées, éventuellement enrichi par ces contraintes.

La méthode `is` vérifie une valeur et agit comme prédicat de type. La méthode `check` retourne un `Right` contenant la valeur validée ou un `Left` contenant une erreur. Si une contrainte est asynchrone, utilisez `asyncCheck` pour attendre le résultat de la validation.

## Voir aussi

- [DDataStructure.integer](/fr/v1/api/lang/dataStructure/integer) : exiger un entier.
