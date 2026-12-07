---
title: "DDataStructure.time | référence API DataStructure"
description: "DDataStructure.time construit une structure décrivant une durée Chrono."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "date"
  link: "/fr/v1/api/lang/dataStructure/date"
next:
  text: "null"
  link: "/fr/v1/api/lang/dataStructure/null"
---

# time

`DDataStructure.time` construit une structure qui décrit une durée Chrono. `DChrono.TheTime` représente une durée et non une heure de la journée. La validation accepte ses instances, sans convertir un nombre de millisecondes ni une chaîne. Utilisez `DChrono.createTime` pour construire une durée avant de la vérifier.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/dataStructure/time.ts-->
```

## Syntaxe

```ts
export function time<
	const GenericConstraints extends readonly Constraint<DChrono.TheTime>[] = readonly [],
>(
	constraints?: GenericConstraints,
): NoInfer<TypeStructure<DChrono.TheTime, readonly [...GenericConstraints]>>;
```

## Paramètres

- `constraints` : contraintes supplémentaires compatibles avec `DChrono.TheTime`. Par défaut, aucune contrainte n'est appliquée.

## Valeur de retour

Retourne une `TypeStructure` représentant `DChrono.TheTime` et conservant les contraintes fournies. `StructureValue` permet d'obtenir le type des valeurs validées, éventuellement enrichi par ces contraintes.

La méthode `is` vérifie une valeur et agit comme prédicat de type. La méthode `check` retourne un `Right` contenant la valeur validée ou un `Left` contenant une erreur. Si une contrainte est asynchrone, utilisez `asyncCheck` pour attendre le résultat de la validation.

## Voir aussi

- [DDataStructure.date](/fr/v1/api/lang/dataStructure/date) : décrire un instant Chrono.
- [DChrono.createTime](/fr/v1/api/lang/chrono/createTime) : construire une valeur Chrono.
