---
title: "DEither.matchInformationOtherwise | traiter des informations avec un repli"
description: "DEither.matchInformationOtherwise choisit une callback selon l’information du résultat ou applique un traitement de repli aux autres entrées."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "matchInformation"
  link: "/fr/v1/api/lang/either/matchInformation"
next:
  text: "matchInformationCombination"
  link: "/fr/v1/api/lang/either/matchInformationCombination"
---

# matchInformationOtherwise

Choisit une callback selon l’information du résultat ou applique un traitement de repli aux autres entrées.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/matchInformationOtherwise.ts-->
```

## Syntaxe

`Either` désigne une union de `Right` et de `Left`.

### Signature curifiée

```ts
export function matchInformationOtherwise<
	GenericInput extends unknown,
	GenericMatcher extends object,
	GenericOutput extends unknown,
>(
	matcher: Matcher<GenericInput, GenericMatcher>,
	otherwise: (
		value: UnhandledInput<GenericInput, GenericMatcher>,
	) => GenericOutput,
): (
	input: GenericInput,
) => (
	| MatcherReturn<GenericMatcher>
	| GenericOutput
);
```

### Signature directe

```ts
export function matchInformationOtherwise<
	GenericInput extends unknown,
	GenericMatcher extends object,
	GenericOutput extends unknown,
>(
	input: GenericInput,
	matcher: Matcher<GenericInput, GenericMatcher>,
	otherwise: (
		value: UnhandledInput<GenericInput, GenericMatcher>,
	) => GenericOutput,
): (
	| MatcherReturn<GenericMatcher>
	| GenericOutput
);
```

## Paramètres

- `input` : résultat ou autre valeur à traiter.
- `matcher` : objet associant chaque information à une callback qui reçoit la valeur contenue dans la variante correspondante. Les clés peuvent couvrir seulement certaines informations.
- `otherwise` : callback recevant l’entrée entière si aucune callback ne correspond, y compris si elle n’est pas un `Either`.

Le type interdit les clés supplémentaires dans `matcher`.

## Valeur de retour

Retourne le résultat de la callback correspondant à l’information. Si aucune callback ne correspond, retourne le résultat de `otherwise`.

Le type de retour réunit les résultats possibles des callbacks et du repli.

La forme curifiée retourne une fonction à utiliser notamment dans un `pipe`.

## Voir aussi

- [DEither.matchInformation](/fr/v1/api/lang/either/matchInformation) : traiter chaque cas possible sans branche de repli.
