---
title: "DDataStructure.boolean | référence API DataStructure"
description: "DDataStructure.boolean construit une structure décrivant un booléen."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "bigint"
  link: "/fr/v1/api/lang/dataStructure/bigint"
next:
  text: "date"
  link: "/fr/v1/api/lang/dataStructure/date"
---

# boolean

`DDataStructure.boolean` construit une structure qui décrit un booléen. La validation accepte uniquement `true` et `false`. Elle ne convertit pas les valeurs comme `0` ou `"true"`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/boolean.ts-->
```

## Syntaxe

```ts
export function boolean<
	const GenericConstraints extends readonly Constraint<boolean>[] = readonly [],
>(
	constraints?: GenericConstraints,
): NoInfer<TypeStructure<boolean, readonly [...GenericConstraints]>>;
```

## Paramètres

- `constraints` : contraintes supplémentaires compatibles avec `boolean`. Par défaut, aucune contrainte n'est appliquée.

## Valeur de retour

Retourne une `TypeStructure` représentant `boolean` et conservant les contraintes fournies. `StructureValue` permet d'obtenir le type des valeurs validées, éventuellement enrichi par ces contraintes.

La méthode `is` vérifie une valeur et agit comme prédicat de type. La méthode `check` retourne un `Right` contenant la valeur validée ou un `Left` contenant une erreur. Si une contrainte est asynchrone, utilisez `asyncCheck` pour attendre le résultat de la validation.

## Voir aussi

- [DDataStructure.literal](/fr/v1/api/lang/dataStructure/literal) : décrire une valeur booléenne précise.
