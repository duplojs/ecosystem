---
title: "DEither.matchInformationCombination | traiter chaque combinaison d’informations"
description: "DEither.matchInformationCombination choisit une callback selon les informations de plusieurs résultats, avec un traitement pour chaque combinaison possible."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "matchInformationOtherwise"
  link: "/fr/v1/api/lang/either/matchInformationOtherwise"
next:
  text: "matchInformationCombinationOtherwise"
  link: "/fr/v1/api/lang/either/matchInformationCombinationOtherwise"
---

# matchInformationCombination

Choisit une callback selon les informations de plusieurs résultats, avec un traitement pour chaque combinaison possible.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/matchInformationCombination.ts-->
```

## Syntaxe

`Either` désigne une union de `Right` et de `Left`.

### Signature curifiée

```ts
export function matchInformationCombination<
	const GenericCombination extends DCommon.AnyTuple<Either>,
	GenericMatcher extends object,
>(
	matcher: Matcher<GenericCombination, GenericMatcher>,
): (
	combination: GenericCombination & RequireInformationCombination<GenericCombination>,
) => (
	| MatcherReturn<GenericMatcher>
);
```

### Signature directe

```ts
export function matchInformationCombination<
	const GenericCombination extends DCommon.AnyTuple<Either>,
	GenericMatcher extends object,
>(
	combination: GenericCombination & RequireInformationCombination<GenericCombination>,
	matcher: Matcher<GenericCombination, GenericMatcher>,
): MatcherReturn<GenericMatcher>;
```

## Paramètres

- `combination` : tuple fini de résultats `Either`. Chaque position peut être une union de variantes, mais le tuple lui-même ne doit pas être une union.
- `matcher` : objet dont les clés concatènent les informations dans l’ordre du tuple avec `/`, par exemple `success/found`. Chaque callback reçoit un tuple des valeurs contenues, dans le même ordre et typées selon la clé. Toutes les combinaisons possibles sont exigées.

Le type interdit les clés supplémentaires dans `matcher`.

## Valeur de retour

Retourne le résultat de la callback correspondant aux informations du tuple.

Le type de retour réunit les résultats possibles des callbacks.

La forme curifiée retourne une fonction à utiliser notamment dans un `pipe`.

## Voir aussi

- [DEither.matchInformationCombinationOtherwise](/fr/v1/api/lang/either/matchInformationCombinationOtherwise) : traiter les autres cas avec un repli.
