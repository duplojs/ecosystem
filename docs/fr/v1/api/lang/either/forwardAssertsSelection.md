---
title: "DEither.forwardAssertsSelection | affirmer une sélection d’informations"
description: "DEither.forwardAssertsSelection retourne une entrée si son information est sélectionnée et lève une exception si elle ne l’est pas."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "isSelected"
  link: "/fr/v1/api/lang/either/isSelected"
next:
  text: "whenIsRight"
  link: "/fr/v1/api/lang/either/whenIsRight"
---

# forwardAssertsSelection

Retourne une entrée si son information est sélectionnée et lève une exception si elle ne l’est pas.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/forwardAssertsSelection.ts-->
```

## Syntaxe

### Signature curifiée

```ts
export function forwardAssertsSelection<
	GenericInput extends Either | DCommon.AnyValue,
	GenericSelector extends Record<
		DKind.GetValue<
			typeof informationKind,
			Extract<GenericInput, Either>
		>,
		boolean
	>,
>(
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
): (input: GenericInput) => Extract<
	SelectedInput<GenericInput, GenericSelector>,
	any
>;
```

### Signature directe

```ts
export function forwardAssertsSelection<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericSelector extends Record<
		DKind.GetValue<
			typeof informationKind,
			Extract<GenericInput, Either>
		>,
		boolean
	>,
>(
	input: GenericInput,
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
): Extract<
	SelectedInput<GenericInput, GenericSelector>,
	any
>;
```

## Paramètres

- `input` : résultat ou autre valeur à transmettre.
- `selector` : objet associant chaque information possible à `true` pour la retenir ou à `false` pour la refuser. Le type impose toutes les informations possibles et interdit les clés supplémentaires.

## Valeur de retour

Retourne l’entrée sans la modifier lorsque son information est associée à `true`. Si elle porte une information non sélectionnée, la fonction lève `ForwardAssertsSelectionError`, qui expose la valeur reçue et le sélecteur. Une entrée sans information est transmise telle quelle.

Le type de retour exclut les variantes associées à `false`, conserve celles associées à `true` ou à un booléen indéterminé, ainsi que les entrées qui ne sont pas des `Either`. La forme curifiée retourne une fonction qui applique cette vérification à son entrée.

## Voir aussi

- [DEither.isSelected](/fr/v1/api/lang/either/isSelected) : tester une sélection sans lever d’exception.
- [DEither.unwrapSelectionOrThrow](/fr/v1/api/lang/either/unwrapSelectionOrThrow) : extraire la valeur sélectionnée ou lever une exception.
