---
title: "DEither.matchInformation | traiter chaque information"
description: "DEither.matchInformation choisit une callback selon l’information du résultat, avec un traitement pour chaque information possible."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "whenIsSelectedOtherwise"
  link: "/fr/v1/api/lang/either/whenIsSelectedOtherwise"
next:
  text: "matchInformationOtherwise"
  link: "/fr/v1/api/lang/either/matchInformationOtherwise"
---

# matchInformation

Choisit une callback selon l’information du résultat, avec un traitement pour chaque information possible.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/matchInformation.ts-->
```

## Syntaxe

`Either` désigne une union de `Right` et de `Left`.

### Signature curifiée

```ts
export function matchInformation<
	GenericInput extends unknown,
	GenericMatcher extends object,
>(
	matcher: Matcher<GenericInput, GenericMatcher>,
): (
	input: GenericInput,
) => (
	| MatcherReturn<GenericMatcher>
	| Exclude<GenericInput, Either>
);
```

### Signature directe

```ts
export function matchInformation<
	GenericInput extends unknown,
	GenericMatcher extends object,
>(
	input: GenericInput,
	matcher: Matcher<GenericInput, GenericMatcher>,
): (
	| MatcherReturn<GenericMatcher>
	| Exclude<GenericInput, Either>
);
```

## Paramètres

- `input` : résultat ou autre valeur à traiter.
- `matcher` : objet associant chaque information à une callback qui reçoit la valeur contenue dans la variante correspondante. Toutes les informations possibles sont exigées.

Le type interdit les clés supplémentaires dans `matcher`.

## Valeur de retour

Retourne le résultat de la callback correspondant à l’information. Une entrée qui n’est pas un `Either` est transmise inchangée.

Le type de retour réunit les résultats des callbacks et les autres entrées possibles.

La forme curifiée retourne une fonction à utiliser notamment dans un `pipe`.

## Voir aussi

- [DEither.matchInformationOtherwise](/fr/v1/api/lang/either/matchInformationOtherwise) : traiter les autres cas avec un repli.
