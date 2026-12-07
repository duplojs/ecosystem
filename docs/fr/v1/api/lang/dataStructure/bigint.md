---
title: "DDataStructure.bigint | référence API DataStructure"
description: "DDataStructure.bigint construit une structure décrivant un entier de type `bigint`."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "number"
  link: "/fr/v1/api/lang/dataStructure/number"
next:
  text: "boolean"
  link: "/fr/v1/api/lang/dataStructure/boolean"
---

# bigint

`DDataStructure.bigint` construit une structure qui décrit un entier de type `bigint`. La validation accepte les valeurs primitives `bigint`. Un `number` ou une chaîne représentant le même entier ne sont pas convertis.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/bigint.ts-->
```

## Syntaxe

```ts
export function bigint<
	const GenericConstraints extends readonly Constraint<bigint>[] = readonly [],
>(
	constraints?: GenericConstraints,
): NoInfer<TypeStructure<bigint, readonly [...GenericConstraints]>>;
```

## Paramètres

- `constraints` : contraintes supplémentaires compatibles avec `bigint`. Par défaut, aucune contrainte n'est appliquée.

## Valeur de retour

Retourne une `TypeStructure` représentant `bigint` et conservant les contraintes fournies. `StructureValue` permet d'obtenir le type des valeurs validées, éventuellement enrichi par ces contraintes.

La méthode `is` vérifie une valeur et agit comme prédicat de type. La méthode `check` retourne un `Right` contenant la valeur validée ou un `Left` contenant une erreur. Si une contrainte est asynchrone, utilisez `asyncCheck` pour attendre le résultat de la validation.

## Voir aussi

- [DDataStructure.number](/fr/v1/api/lang/dataStructure/number) : décrire un nombre fini.
