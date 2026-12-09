---
title: "DDataStructure.date - Référence API DataStructure"
description: "DDataStructure.date construit une structure décrivant un instant Chrono."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "boolean"
  link: "/fr/v1/api/lang/dataStructure/boolean"
next:
  text: "time"
  link: "/fr/v1/api/lang/dataStructure/time"
---

# date

`DDataStructure.date` construit une structure qui décrit un instant Chrono. La validation accepte une instance de `DChrono.TheDate`. Une `Date` native, une chaîne ou un timestamp ne sont pas convertis. Utilisez `DChrono.createDate` pour construire une date Chrono avant de la vérifier.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/date.ts-->
```

## Syntaxe

```ts
export function date<
	const GenericConstraints extends readonly Constraint<DChrono.TheDate>[] = readonly [],
>(
	constraints?: GenericConstraints,
): NoInfer<TypeStructure<DChrono.TheDate, readonly [...GenericConstraints]>>;
```

## Paramètres

- `constraints` : contraintes supplémentaires compatibles avec `DChrono.TheDate`. Par défaut, aucune contrainte n'est appliquée.

## Valeur de retour

Retourne une `TypeStructure` représentant `DChrono.TheDate` et conservant les contraintes fournies. `StructureValue` permet d'obtenir le type des valeurs validées, éventuellement enrichi par ces contraintes.

La méthode `is` vérifie une valeur et agit comme prédicat de type. La méthode `check` retourne un `Right` contenant la valeur validée ou un `Left` contenant une erreur. Si une contrainte est asynchrone, utilisez `asyncCheck` pour attendre le résultat de la validation.

## Voir aussi

- [DDataStructure.time](/fr/v1/api/lang/dataStructure/time) : décrire une durée Chrono.
- [DChrono.createDate](/fr/v1/api/lang/chrono/createDate) : construire une valeur Chrono.
