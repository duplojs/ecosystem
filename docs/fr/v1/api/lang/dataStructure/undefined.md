---
title: "DDataStructure.undefined | référence API DataStructure"
description: "DDataStructure.undefined construit une structure décrivant la valeur `undefined`."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "null"
  link: "/fr/v1/api/lang/dataStructure/null"
next:
  text: "literal"
  link: "/fr/v1/api/lang/dataStructure/literal"
---

# undefined

`DDataStructure.undefined` construit une structure qui décrit la valeur `undefined`. Seule la valeur `undefined` est acceptée. Pour ajouter `undefined` à un autre contrat, utilisez `optional`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/undefined.ts-->
```

## Syntaxe

```ts
declare function undefinedHelper<
	const GenericConstraints extends readonly Constraint<undefined>[] = readonly [],
>(
	constraints?: GenericConstraints,
): NoInfer<TypeStructure<undefined, readonly [...GenericConstraints]>>;

export { undefinedHelper as undefined };
```

## Paramètres

- `constraints` : contraintes supplémentaires compatibles avec `undefined`. Par défaut, aucune contrainte n'est appliquée.

## Valeur de retour

Retourne une `TypeStructure` représentant `undefined` et conservant les contraintes fournies. `StructureValue` permet d'obtenir le type des valeurs validées, éventuellement enrichi par ces contraintes.

La méthode `is` vérifie une valeur et agit comme prédicat de type. La méthode `check` retourne un `Right` contenant la valeur validée ou un `Left` contenant une erreur. Si une contrainte est asynchrone, utilisez `asyncCheck` pour attendre le résultat de la validation.

## Voir aussi

- [DDataStructure.optional](/fr/v1/api/lang/dataStructure/optional) : ajouter `undefined` à une structure.
