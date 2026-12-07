---
title: "DDataStructure.null | référence API DataStructure"
description: "DDataStructure.null construit une structure décrivant la valeur `null`."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "time"
  link: "/fr/v1/api/lang/dataStructure/time"
next:
  text: "undefined"
  link: "/fr/v1/api/lang/dataStructure/undefined"
---

# null

`DDataStructure.null` construit une structure qui décrit la valeur `null`. Seule la valeur `null` est acceptée. Pour ajouter `null` à un autre contrat, utilisez `nullable`.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/null.ts-->
```

## Syntaxe

```ts
declare function nullHelper<
	const GenericConstraints extends readonly Constraint<null>[] = readonly [],
>(
	constraints?: GenericConstraints,
): NoInfer<TypeStructure<null, readonly [...GenericConstraints]>>;

export { nullHelper as null };
```

## Paramètres

- `constraints` : contraintes supplémentaires compatibles avec `null`. Par défaut, aucune contrainte n'est appliquée.

## Valeur de retour

Retourne une `TypeStructure` représentant `null` et conservant les contraintes fournies. `StructureValue` permet d'obtenir le type des valeurs validées, éventuellement enrichi par ces contraintes.

La méthode `is` vérifie une valeur et agit comme prédicat de type. La méthode `check` retourne un `Right` contenant la valeur validée ou un `Left` contenant une erreur. Si une contrainte est asynchrone, utilisez `asyncCheck` pour attendre le résultat de la validation.

## Voir aussi

- [DDataStructure.nullable](/fr/v1/api/lang/dataStructure/nullable) : ajouter `null` à une structure.
