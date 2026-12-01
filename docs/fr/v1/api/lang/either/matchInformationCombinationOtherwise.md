---
title: "DEither.matchInformationCombinationOtherwise | traiter des combinaisons avec un repli"
description: "DEither.matchInformationCombinationOtherwise choisit une callback pour certaines combinaisons d’informations et applique un traitement de repli aux autres."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "matchInformationCombination"
  link: "/fr/v1/api/lang/either/matchInformationCombination"
next:
  text: "unwrapRight"
  link: "/fr/v1/api/lang/either/unwrapRight"
---

# matchInformationCombinationOtherwise

Choisit une callback pour certaines combinaisons d’informations et applique un traitement de repli aux autres.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/matchInformationCombinationOtherwise.ts-->
```

## Syntaxe

`Either` désigne une union de `Right` et de `Left`.

### Signature curifiée

```ts
export function matchInformationCombinationOtherwise<
	const GenericCombination extends DCommon.AnyTuple<Either>,
	GenericMatcher extends object,
	GenericOutput extends unknown,
>(
	matcher: Matcher<GenericCombination, GenericMatcher>,
	otherwise: (
		combination: UnhandledInput<GenericCombination, GenericMatcher>,
	) => GenericOutput,
): (
	combination: GenericCombination & RequireInformationCombination<GenericCombination>,
) => (
	| MatcherReturn<GenericMatcher>
	| GenericOutput
);
```

### Signature directe

```ts
export function matchInformationCombinationOtherwise<
	const GenericCombination extends DCommon.AnyTuple<Either>,
	GenericMatcher extends object,
	GenericOutput extends unknown,
>(
	combination: GenericCombination & RequireInformationCombination<GenericCombination>,
	matcher: Matcher<GenericCombination, GenericMatcher>,
	otherwise: (
		combination: UnhandledInput<GenericCombination, GenericMatcher>,
	) => GenericOutput,
): (
	| MatcherReturn<GenericMatcher>
	| GenericOutput
);
```

## Paramètres

- `combination` : tuple fini de résultats `Either`. Chaque position peut être une union de variantes, mais le tuple lui-même ne doit pas être une union.
- `matcher` : objet dont les clés concatènent les informations dans l’ordre du tuple avec `/`, par exemple `success/found`. Chaque callback reçoit un tuple des valeurs contenues, dans le même ordre et typées selon la clé. Les clés peuvent couvrir seulement certaines combinaisons.
- `otherwise` : callback recevant le tuple original des résultats pour une combinaison non traitée.

Le type interdit les clés supplémentaires dans `matcher`.

## Valeur de retour

Retourne le résultat de la callback correspondant aux informations du tuple. Si aucune callback ne correspond, retourne le résultat de `otherwise`.

Le type de retour réunit les résultats possibles des callbacks et du repli.

La forme curifiée retourne une fonction à utiliser notamment dans un `pipe`.

## Voir aussi

- [DEither.matchInformationCombination](/fr/v1/api/lang/either/matchInformationCombination) : traiter chaque cas possible sans branche de repli.
