---
title: "DEither.unwrapSelectionOrThrow | extraire une sélection ou lever une exception"
description: "DEither.unwrapSelectionOrThrow extrait la valeur d’un résultat retenu par une sélection ou lève une exception si l’entrée ne correspond pas."
outline: [2, 3]
pageClass: docs-layout-api
prev:
  text: "unwrapByInformationOrThrow"
  link: "/fr/v1/api/lang/either/unwrapByInformationOrThrow"
next:
  text: "rightPipe"
  link: "/fr/v1/api/lang/either/rightPipe"
---

# unwrapSelectionOrThrow

Extrait la valeur d’un résultat retenu par une sélection ou lève une exception si l’entrée ne correspond pas.

## Exemple

```ts twoslash
<!--@include: @/examples/v1/api/lang/either/unwrapSelectionOrThrow.ts-->
```

## Syntaxe

Les signatures suivantes sont synthétiques. `Either` désigne une union de `Right` et de `Left`. `ForbiddenMoreKey` interdit les clés supplémentaires et `SelectedValue` représente le calcul des valeurs susceptibles d’être sélectionnées.

### Signature curifiée

```ts
export function unwrapSelectionOrThrow<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericSelector extends Record<
		GetInformation<Extract<GenericInput, Either>>,
		boolean,
	>,
>(
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
): (
	input: GenericInput,
) => SelectedValue<GenericInput, GenericSelector>;
```

### Signature directe

```ts
export function unwrapSelectionOrThrow<
	GenericInput extends Either | DCommon.AnyValue,
	const GenericSelector extends Record<
		GetInformation<Extract<GenericInput, Either>>,
		boolean,
	>,
>(
	input: GenericInput,
	selector: GenericSelector & ForbiddenMoreKey<GenericInput, GenericSelector>,
): SelectedValue<GenericInput, GenericSelector>;
```

## Paramètres

- `input` : résultat ou autre valeur à examiner.
- `selector` : objet associant chaque information possible à un booléen. Le type impose toutes les informations et interdit les clés supplémentaires. Un booléen indéterminé peut sélectionner la variante à l’exécution.

## Valeur de retour

Si l’entrée porte une valeur et une information associée à `true` dans `selector`, retourne la valeur contenue. Sinon, lève `DEither.HasNotSelectedInformationError`. Ses propriétés `value` et `selector` contiennent respectivement l’entrée et la sélection fournie.

Le type de retour réunit uniquement les valeurs des variantes sélectionnées ou susceptibles de l’être par un booléen indéterminé. La forme curifiée retourne une fonction utilisable dans un `pipe`.

## Voir aussi

- [DEither.unwrapSelection](/fr/v1/api/lang/either/unwrapSelection) : transmettre les entrées qui ne sont pas sélectionnées.
