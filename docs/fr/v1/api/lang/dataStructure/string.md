---
title: "DDataStructure.string | référence API DataStructure"
description: "DDataStructure.string construit une structure décrivant une chaîne de caractères."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "DataStructure"
  link: "/fr/v1/api/lang/dataStructure/"
next:
  text: "number"
  link: "/fr/v1/api/lang/dataStructure/number"
---

# string

`DDataStructure.string` construit une structure qui décrit une chaîne de caractères. Toute chaîne primitive est acceptée, y compris la chaîne vide. Pour imposer une longueur ou un format, ajoutez des contraintes.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/string.ts-->
```

## Syntaxe

```ts
export function string<
	const GenericConstraints extends readonly Constraint<string>[] = readonly [],
>(
	constraints?: GenericConstraints,
): NoInfer<TypeStructure<string, readonly [...GenericConstraints]>>;
```

## Paramètres

- `constraints` : contraintes supplémentaires compatibles avec `string`. Par défaut, aucune contrainte n'est appliquée.

## Valeur de retour

Retourne une `TypeStructure` représentant `string` et conservant les contraintes fournies. `StructureValue` permet d'obtenir le type des valeurs validées, éventuellement enrichi par ces contraintes.

La méthode `is` vérifie une valeur et agit comme prédicat de type. La méthode `check` retourne un `Right` contenant la valeur validée ou un `Left` contenant une erreur. Si une contrainte est asynchrone, utilisez `asyncCheck` pour attendre le résultat de la validation.

## Voir aussi

- [DDataStructure.minCharacters](/fr/v1/api/lang/dataStructure/minCharacters) : imposer une longueur minimale.
